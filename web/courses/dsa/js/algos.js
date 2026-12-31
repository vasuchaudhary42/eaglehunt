// The animation library. Each entry: { id, topic, name, lc, code, presets, gen, run(d), check }.
// ===== generic panel helpers =====
const A = (label, vals, o = {}) => ({ t: 'arr', label, cells: vals.map((v, i) => ({ v, c: o.cls ? o.cls(i, v) || '' : '' })), ptrs: o.ptrs || [] });
const L = (label, items, kind = 'list') => ({ t: 'list', label, items: items.map(String), kind });
const G = (label, rows, o = {}) => ({ t: 'grid', label, rows, rh: o.rh, ch: o.ch });
// Bars with water on top (water[i] units above bar i).
// Colours are read now, not when the frame is drawn: by then the variables hold their final values.
const frozen = (vals, f) => { const c = vals.map((v, i) => (f ? f(i, v) || '' : '')); return i => c[i]; };
const WB = (label, vals, water, o = {}) => ({ t: 'water', label, vals: [...vals], water: [...water], cls: frozen(vals, o.cls), ptrs: o.ptrs || [] });
const B = (label, vals, o = {}) => ({ t: 'bars', label, vals: [...vals], cls: frozen(vals, o.cls), ptrs: o.ptrs || [] });
const R = (n, lo, hi) => Array.from({ length: n }, () => lo + Math.floor(Math.random() * (hi - lo + 1)));
const pick = a => a[Math.floor(Math.random() * a.length)];
function rec(F) { return (line, note, panels, vars, extra) => F.push(Object.assign({ line, note, panels, vars: vars || [] }, extra || {})); }
const ALG = [];
// ---------- arrays ----------
ALG.push({ id: 'rotate', topic: 'arrays', name: 'Rotate array by reversal', lc: 189,
  code: ['function rotate(a, k) {', '  k %= a.length;', '  reverse(a, 0, a.length - 1);', '  reverse(a, 0, k - 1);', '  reverse(a, k, a.length - 1);', '}', 'function reverse(a, i, j) {', '  while (i < j) { [a[i], a[j]] = [a[j], a[i]]; i++; j--; }', '}'],
  presets: [{ a: [1, 2, 3, 4, 5, 6, 7], k: 3 }, { a: [1, 2, 3, 4], k: 6 }, { a: [5, 8, 2], k: 3 }], gen: () => ({ a: R(5 + Math.floor(Math.random() * 4), 1, 9), k: 1 + Math.floor(Math.random() * 9) }),
  run(d) { const a = d.a.slice(), n = a.length, F = [], s = rec(F); const k = d.k % n;
    const show = (lo, hi, i, j) => [A('a', a, { cls: x => x >= lo && x <= hi ? 'sel' : '', ptrs: i <= j ? [{ n: 'i', i, c: 'p1' }, { n: 'j', i: j, c: 'p2' }] : [] })];
    s(2, `k = ${d.k} % ${n} = ${k}. ${d.k >= n ? `${n} steps bring every value back home, so only the remainder counts.` : `The last ${k} value${k === 1 ? '' : 's'} must move to the front.`}`, [A('a', a)], [['k', k]]);
    const rev = (lo, hi, line, why, x) => { let i = lo, j = hi; s(line, why, show(lo, hi, i, j), [['k', k]], x); while (i < j) { s(8, `Swap ${a[i]} at index ${i} with ${a[j]} at index ${j}. Then i and j move one step towards each other.`, ([a[i], a[j]] = [a[j], a[i]], show(lo, hi, i, j)), [['i', i], ['j', j]]); i++; j--; } };
    rev(0, n - 1, 3, `First reversal: the whole array. It brings the end of the array to the front.`);
    rev(0, k - 1, 4, k === 0 ? 'k is 0, so there is no front block to reverse.' : k === 1 ? `The front block is only the ${a[0]}, and one value has no order to repair.` : `The first ${k} places hold the right values, but backwards: ${a.slice(0, k).join(', ')}. Reverse only them.`);
    rev(k, n - 1, 5, k === n - 1 ? `Only the ${a[k]} is left behind the front block. One value needs no reversal.` : k === 0 ? `There is no front block, so all ${n} values are still backwards: ${a.join(', ')}. Reverse them again.` : k === 0 ? `There is no front block, so all ${n} values are still backwards: ${a.join(', ')}. Reverse them again.` : `The other ${n - k} values are still backwards: ${a.slice(k).join(', ')}. Reverse them too.`, { ask: { q: k === 0 ? `There is no front block. What about the ${n} values?` : `The front block of ${k} is ready. What about the other ${n - k} value${n - k === 1 ? '' : 's'}?`, right: k === n - 1 ? 'Nothing: one value has no order' : 'They are backwards: reverse them', wrong: [k === n - 1 ? 'It must be swapped with the first value' : 'They are in order already', 'Reverse the whole array again'] } });
    s(5, `Done: [${a.join(', ')}].`, [A('a', a, { cls: () => 'hit' })], [], { end: true }); F.res = a; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.rotate(d.a.slice(), d.k)) });
ALG.push({ id: 'spiral', topic: 'arrays', name: 'Spiral matrix', lc: 54,
  code: ['function spiralOrder(m) {', '  let top = 0, bot = m.length - 1, lft = 0, rgt = m[0].length - 1;', '  const out = [];', '  while (top <= bot && lft <= rgt) {', '    for (let j = lft; j <= rgt; j++) out.push(m[top][j]); top++;', '    for (let i = top; i <= bot; i++) out.push(m[i][rgt]); rgt--;', '    if (top <= bot) { for (let j = rgt; j >= lft; j--) out.push(m[bot][j]); bot--; }', '    if (lft <= rgt) { for (let i = bot; i >= top; i--) out.push(m[i][lft]); lft++; }', '  }', '  return out;', '}'],
  presets: [{ r: 3, c: 4 }, { r: 4, c: 4 }, { r: 3, c: 1 }], gen: () => ({ r: 1 + Math.floor(Math.random() * 4), c: 1 + Math.floor(Math.random() * 5) }),
  run(d) { const m = Array.from({ length: d.r }, (_, i) => Array.from({ length: d.c }, (_, j) => i * d.c + j + 1)), F = [], s = rec(F), out = [], seen = new Set();
    let top = 0, bot = d.r - 1, lft = 0, rgt = d.c - 1;
    const show = cur => [G('matrix', m.map((row, i) => row.map((v, j) => ({ v, c: cur && cur[0] === i && cur[1] === j ? 'on' : seen.has(i * d.c + j) ? 'pre' : (i < top || i > bot || j < lft || j > rgt) ? 'out' : '' })))), L('out', out)];
    const vars = () => [['top', top], ['bot', bot], ['lft', lft], ['rgt', rgt]];
    s(2, 'Four borders mark the unvisited rectangle. Each walk reads one side and moves its border inward.', show(), vars());
    // One side: read its cells, then move its border. The last cell and the move share a frame, as they share a line.
    const walk = (cells, line, side, move, none, x) => {
      if (!cells.length) { move(); s(line, none, show(), vars(), x); return; }
      cells.forEach(([i, j], k) => {
        out.push(m[i][j]); seen.add(i * d.c + j); const moved = k === cells.length - 1 ? ` This side is used up, so ${move()}.` : '';
        s(line, `${k ? 'Read' : `${side}: read`} ${m[i][j]} at row ${i}, column ${j}.${moved}`, show([i, j]), vars(), k ? {} : x);
      });
    };
    const span = (a, b) => Array.from({ length: Math.max(0, Math.abs(b - a) + 1) }, (_, k) => a + (a <= b ? k : -k));
    const check = (ok, q, go, stop) => ({ ask: { q, right: ok ? go : stop, wrong: [ok ? stop : go, 'Go back to the top row at once'] } });
    while (top <= bot && lft <= rgt) {
      walk(span(lft, rgt).map(j => [top, j]), 5, `Top row, left to right`, () => `top moves down to ${++top}`);
      walk(top <= bot ? span(top, bot).map(i => [i, rgt]) : [], 6, 'Right column, downwards', () => `rgt moves left to ${--rgt}`, 'The corner was the only cell of the right column, and it was read already. rgt moves left.');
      const row = top <= bot && lft > rgt ? {} : check(top <= bot, `top is ${top} and bot is ${bot}. What comes after the right column?`, 'A row is left: walk the bottom row back', 'No row is left: skip the bottom row');
      if (top <= bot) walk(lft <= rgt ? span(rgt, lft).map(j => [bot, j]) : [], 7, 'Bottom row, right to left', () => `bot moves up to ${--bot}`, 'The corner was the only cell of the bottom row, and it was read already. bot moves up.', row);
      else s(7, `top is ${top} and bot is ${bot}, so no row is left. Without this check, the row just read would be read again backwards.`, show(), vars(), row);
      if (lft <= rgt) walk(top <= bot ? span(bot, top).map(i => [i, lft]) : [], 8, 'Left column, upwards', () => `lft moves right to ${++lft}`, 'Every cell of the left column is a corner, and it was read already. lft moves right.');
      else s(8, `lft is ${lft} and rgt is ${rgt}, so no column is left. Skip the left column.`, show(), vars());
    }
    s(10, `The borders have crossed, so all ${d.r * d.c} cells were read, each exactly once.`, show(), vars(), { end: true }); F.res = out; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.spiral(Array.from({ length: d.r }, (_, i) => Array.from({ length: d.c }, (_, j) => i * d.c + j + 1)))) });
// ---------- hash ----------
ALG.push({ id: 'twosum', topic: 'hash', name: 'Two Sum with a hash map', lc: 1,
  code: ['function twoSum(a, target) {', '  const seen = new Map();', '  for (let i = 0; i < a.length; i++) {', '    const need = target - a[i];', '    if (seen.has(need)) return [seen.get(need), i];', '    seen.set(a[i], i);', '  }', '  return null;', '}'],
  presets: [{ a: [2, 11, 7, 15], t: 9 }, { a: [5, 8, 2, 1], t: 10 }, { a: [3, 3], t: 6 }], gen: () => { for (;;) { const a = R(6, 1, 12), i = R(1, 0, 5)[0], t = a[i] + a[(i + R(1, 1, 5)[0]) % 6]; if (a.reduce((n, x, i) => n + a.slice(i + 1).filter(y => x + y === t).length, 0) === 1) return { a, t }; } },
  run(d) { const a = d.a, F = [], s = rec(F), seen = new Map();
    const show = (i, hit) => [A('a', a, { cls: x => hit && hit.includes(x) ? 'hit' : x < i ? 'pre' : '', ptrs: i < a.length ? [{ n: 'i', i, c: 'p1' }] : [] }), L('seen (value → index)', [...seen].map(([k, v]) => `${k} → ${v}`), 'map')];
    s(2, `The map starts empty. It will remember each value we pass, together with its index. The target is ${d.t}.`, show(0), [['target', d.t]]);
    for (let i = 0; i < a.length; i++) {
      const need = d.t - a[i];
      s(4, `At index ${i} stands ${a[i]}. Its partner must be ${d.t} − ${a[i]} = ${need}.`, show(i), [['i', i], ['a[i]', a[i]], ['need', need]]);
      const has = seen.has(need);
      const ask = { q: `Is ${need} already in the map?`, opts: ['Yes: return the pair', 'No: store a[i] and continue'], ans: has ? 0 : 1 };
      if (has) { s(5, `${need} is in the map with index ${seen.get(need)}, and ${need} + ${a[i]} = ${d.t}. Return [${seen.get(need)}, ${i}].`, show(i, [seen.get(need), i]), [['i', i], ['need', need]], { ask, end: true }); F.res = [seen.get(need), i]; return F; }
      s(5, need === a[i] ? `${need} is not in the map. This ${a[i]} is not stored yet, so it cannot pair with itself.` : `${need} is not in the map, so no earlier value is the partner of ${a[i]}.`, show(i), [['i', i], ['need', need]], { ask });
      seen.set(a[i], i); s(6, `Store ${a[i]} → ${i}. If a ${need} comes later, its lookup will find this ${a[i]}.`, show(i), [['i', i], ['need', need]]);
    }
    s(8, 'No pair found. Return null.', show(a.length), [], { end: true }); F.res = null; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.twoSum(d.a, d.t)) });
ALG.push({ id: 'consec', topic: 'hash', name: 'Longest consecutive sequence', lc: 128,
  code: ['function longestConsecutive(a) {', '  const s = new Set(a); let best = 0;', '  for (const x of s) {', '    if (s.has(x - 1)) continue;', '    let y = x;', '    while (s.has(y + 1)) y++;', '    best = Math.max(best, y - x + 1);', '  }', '  return best;', '}'],
  presets: [{ a: [20, 8, 7, 12, 5, 13, 6] }, { a: [6, 3, 9, 4, 7, 5, 3, 8, 6] }, { a: [] }], gen: () => ({ a: R(8, 0, 12) }),
  run(d) { const set = new Set(d.a), xs = [...set], sorted = [...set].sort((p, q) => p - q), F = [], s = rec(F); let best = 0;
    const show = (cur, run) => [A('set (shown sorted)', sorted, { cls: (_, v) => run && v >= run[0] && v <= run[1] ? 'sel' : v === cur ? 'on' : '' })];
    s(2, 'Put every value in a set. Copies disappear, and "is this number there?" now takes one step.', show(), [['best', 0]]);
    for (const x of xs) {
      const ask = { q: `Is ${x - 1} in the set?`, opts: [`Yes: ${x} is not the start of a run, skip it`, `No: ${x} starts a run, walk it`], ans: set.has(x - 1) ? 0 : 1 };
      if (set.has(x - 1)) { s(4, `${x - 1} is in the set, so ${x} is inside a run. That run is counted from its start, so skip.`, show(x), [['x', x], ['best', best]], { ask }); continue; }
      s(4, `${x - 1} is missing: ${x} starts a run.`, show(x), [['x', x], ['best', best]], { ask });
      let y = x; while (set.has(y + 1)) { y++; s(6, `${y} is in the set, so the run grows to ${x}..${y}.`, show(x, [x, y]), [['x', x], ['y', y], ['best', best]]); }
      best = Math.max(best, y - x + 1); s(7, `Run ${x}..${y} has length ${y - x + 1}. best = ${best}.`, show(x, [x, y]), [['best', best]]);
    }
    s(9, `Return ${best}. The loop meets each number once, and a run is walked only from its start, so this is O(n) without sorting.`, show(), [['best', best]], { end: true }); F.res = best; return F; },
  check: (d, F, T) => F.res === T.longestConsecutive(d.a) });
// ---------- sliding window ----------
ALG.push({ id: 'lsub', topic: 'sw', name: 'Longest substring without repeats', lc: 3,
  code: ['function lengthOfLongestSubstring(s) {', '  const last = new Map(); let left = 0, best = 0;', '  for (let i = 0; i < s.length; i++) {', '    if (last.has(s[i]) && last.get(s[i]) >= left)', '      left = last.get(s[i]) + 1;', '    last.set(s[i], i);', '    best = Math.max(best, i - left + 1);', '  }', '  return best;', '}'],
  presets: [{ s: 'abcabcbb' }, { s: 'pwwkew' }, { s: 'abba' }], gen: () => ({ s: R(9, 0, 3).map(x => 'abcd'[x]).join('') }),
  run(d) { const str = d.s, F = [], s = rec(F), last = new Map(); let left = 0, best = 0, bl = 0;
    const show = i => [A('s', str.split(''), { cls: x => x >= left && x <= i ? 'sel' : x >= bl && x < bl + best ? 'best' : '', ptrs: [{ n: 'left', i: left, c: 'p1' }, { n: 'i', i: Math.min(i, str.length - 1), c: 'p2' }] }), L('last seen', [...last].map(([k, v]) => `${k} → ${v}`), 'map')];
    s(2, 'The window [left, i] never contains a repeat. The map remembers where each character was last seen.', show(-1), [['best', 0]]);
    for (let i = 0; i < str.length; i++) {
      const c = str[i], inWin = last.has(c) && last.get(c) >= left;
      const ask = { q: `'${c}' at index ${i}: is it already inside the window?`, opts: ['Yes: jump left past its last position', 'No: just extend the window'], ans: inWin ? 0 : 1 };
      if (inWin) { s(4, `'${c}' was last at ${last.get(c)}, inside the window.`, show(i), [['i', i], ['left', left]], { ask }); left = last.get(c) + 1; s(5, `Any start at index ${left - 1} or before would hold both copies of '${c}'. So left jumps to ${left}, just past the old one.`, show(i), [['left', left]]); }
      else s(4, last.has(c) ? `'${c}' was seen at ${last.get(c)}, but that is before left = ${left}, so it does not matter.` : `'${c}' has not been seen.`, show(i), [['i', i], ['left', left]], { ask });
      last.set(c, i); if (i - left + 1 > best) { best = i - left + 1; bl = left; }
      s(7, `Window "${str.slice(left, i + 1)}" has length ${i - left + 1}. best = ${best}.`, show(i), [['left', left], ['i', i], ['best', best]]);
    }
    s(9, `Return ${best}. Each index enters the window once and left only moves forward: O(n).`, show(str.length - 1), [['best', best]], { end: true }); F.res = best; return F; },
  check: (d, F, T) => F.res === T.longestUnique(d.s) });
// The same task with the shrinking loop that most window problems use: the topic card of the longest window plays it.
ALG.push({ id: 'lsubset', topic: 'sw', name: 'Longest piece without repeats, shrinking', lc: 0,
  code: ['function longestUnique(s) {', '  const inside = new Set();', '  let left = 0, best = 0;', '  for (let i = 0; i < s.length; i++) {', '    while (inside.has(s[i])) {', '      inside.delete(s[left]);', '      left++;', '    }', '    inside.add(s[i]);', '    best = Math.max(best, i - left + 1);', '  }', '  return best;', '}'],
  presets: [{ s: 'abcbad' }, { s: 'pwwkew' }], gen: () => ({ s: R(8, 0, 3).map(x => 'abcd'[x]).join('') }),
  run(d) { const str = d.s, F = [], s = rec(F), inside = new Set(); let left = 0, best = 0;
    const show = i => [A('s', str.split(''), { cls: x => x >= left && x < left + inside.size ? 'sel' : x === i ? 'on' : '', ptrs: [{ n: 'left', i: Math.min(left, str.length - 1), c: 'p1' }, ...(i >= 0 ? [{ n: 'i', i, c: 'p2' }] : [])] }), L('inside (letters in the window)', [...inside], 'map')];
    const vars = () => [['left', left], ['best', best]];
    s(3, 'The window is empty. The set inside will hold its letters.', show(-1), vars());
    for (let i = 0; i < str.length; i++) {
      const c = str[i], bad = inside.has(c);
      s(5, bad ? `'${c}' is already in the window. It must shrink from the left until the old '${c}' is out.` : `'${c}' is not in the window. It can come in.`, show(i), vars(), { ask: { q: `'${c}' comes next. What happens?`, opts: ['It comes in at once', 'The window shrinks first'], ans: bad ? 1 : 0 } });
      while (inside.has(c)) { const out = str[left]; inside.delete(out); left++; s(7, `'${out}' leaves, left moves to ${left}. ${inside.has(c) ? `'${c}' is still inside: go on.` : `Now no '${c}' is inside.`}`, show(i), vars()); }
      inside.add(c); const now = i - left + 1, old = best; best = Math.max(best, now);
      s(10, `'${c}' comes in: "${str.slice(left, i + 1)}" has length ${now}. ${now > old ? `New best: ${best}.` : `best stays ${best}.`}`, show(i), vars());
    }
    s(12, `Return ${best}. Every letter comes in once and leaves at most once: O(n).`, show(str.length - 1), vars(), { end: true }); F.res = best; return F; },
  check: (d, F, T) => F.res === T.longestUnique(d.s) });
ALG.push({ id: 'minwin', topic: 'sw', name: 'Minimum window substring', lc: 76,
  code: ['function minWindow(s, t) {', '  const need = countChars(t); let missing = need.size, l = 0, best = [0, Infinity];', '  for (let r = 0; r < s.length; r++) {', '    if (need.has(s[r])) { need.set(s[r], need.get(s[r]) - 1); if (need.get(s[r]) === 0) missing--; }', '    while (missing === 0) {', '      if (r - l < best[1] - best[0]) best = [l, r];', '      if (need.has(s[l])) { need.set(s[l], need.get(s[l]) + 1); if (need.get(s[l]) > 0) missing++; }', '      l++;', '    }', '  }', '  return best[1] === Infinity ? "" : s.slice(best[0], best[1] + 1);', '}'],
  presets: [{ s: 'CRAFTYYACHT', t: 'CAT' }, { s: 'aabdcab', t: 'abc' }, { s: 'abcb', t: 'aa' }], gen: () => {   // the shortest piece must be the only one of its length
    for (;;) { const s = R(10, 0, 3).map(x => 'abcd'[x]).join(''), t = R(R(1, 1, 3)[0], 0, 2).map(x => 'abc'[x]).join(''), all = w => [...t].every(c => w.split(c).length >= t.split(c).length);
      let n = 1, hits = 0; for (; n <= s.length && !hits; n++) for (let i = 0; i + n <= s.length; i++) if (all(s.slice(i, i + n))) hits++;
      if (hits <= 1) return { s, t }; } },
  run(d) { const str = d.s, F = [], s = rec(F), need = new Map(); for (const c of d.t) need.set(c, (need.get(c) || 0) + 1); let missing = need.size, l = 0, best = [0, Infinity];
    const show = r => [A('s', str.split(''), { cls: x => x >= l && x <= r ? 'sel' : best[1] !== Infinity && x >= best[0] && x <= best[1] ? 'best' : '', ptrs: [{ n: 'l', i: Math.min(l, str.length - 1), c: 'p1' }, { n: 'r', i: Math.max(0, r), c: 'p2' }] }), L('still needed (char → count)', [...need].map(([k, v]) => `${k} → ${v}`), 'map')];
    const vars = r => [['l', l], ['r', r], ['missing', missing], ['best', best[1] === Infinity ? '–' : `"${str.slice(best[0], best[1] + 1)}"`]];
    const m = c => c < 0 ? '−' + -c : c, len = w => w[1] - w[0] + 1;
    s(2, `need holds how many copies of each letter of "${d.t}" the window still lacks. ${missing === 1 ? '1 letter is' : `${missing} different letters are`} not covered yet, so missing = ${missing}.`, show(-1), vars(-1));
    for (let r = 0; r < str.length; r++) {
      const c = str[r]; if (need.has(c)) { need.set(c, need.get(c) - 1); if (need.get(c) === 0) missing--; }
      const nc = need.get(c);
      s(4, nc === undefined ? `'${c}' at index ${r} is not in "${d.t}". It only makes the window longer.` : nc === 0 ? `'${c}' at index ${r} brings need of '${c}' to 0. This letter is covered, so missing drops to ${missing}.${missing ? '' : ' The window is complete.'}` : nc < 0 ? `'${c}' at index ${r} is more than needed: need falls to ${m(nc)}. A spare copy can leave later.` : `'${c}' at index ${r} is needed. need falls to ${nc}, so more copies must still come.`, show(r), vars(r));
      while (missing === 0) {
        const old = best, now = r - l + 1; if (r - l < best[1] - best[0]) best = [l, r];
        s(6, `"${str.slice(l, r + 1)}" holds all of "${d.t}". Its length is ${now}. ${old[1] === Infinity ? 'It is the first complete window, so record it.' : best !== old ? `That is shorter than ${len(old)}, so record it.` : `That is not shorter than the best, ${len(best)}.`}`, show(r), vars(r));
        const dch = str[l], was = need.get(dch), opts = ['Not complete any more: read on', 'Still complete: a spare copy is inside', 'Still complete: t does not use it'], ans = was === undefined ? 2 : was < 0 ? 1 : 0;
        const ask = { ask: { q: `The window is complete, and '${dch}' at index ${l} leaves it. ${was === undefined ? `need has no entry for '${dch}'` : `need of '${dch}' is ${m(was)}`}. What is true after that?`, right: opts[ans], wrong: opts.filter((_, o) => o !== ans) } }; if (need.has(dch)) { need.set(dch, need.get(dch) + 1); if (need.get(dch) > 0) missing++; }
        l++; s(8, missing ? `Start ${l - 1} is finished: '${dch}' leaves, and now one '${dch}' is missing. Stop shrinking and read on.` : was === undefined ? `Start ${l - 1} is finished: '${dch}' leaves. "${d.t}" does not use it, so the window is still complete.` : `Start ${l - 1} is finished: '${dch}' leaves. A spare '${dch}' was inside, need goes from ${m(was)} to ${m(was + 1)}, so the window is still complete.`, show(r), vars(r), ask);
      }
    }
    const res = best[1] === Infinity ? '' : str.slice(best[0], best[1] + 1);
    s(11, res ? `Return "${res}", the shortest complete window. Each index entered once and left at most once.` : `missing never reached 0, so no window holds all of "${d.t}". Return an empty string.`, show(str.length - 1), vars(str.length - 1), { end: true }); F.res = res; return F; },
  check: (d, F, T) => F.res.length === T.minWindow(d.s, d.t).length });
// ---------- prefix ----------
ALG.push({ id: 'subk', topic: 'prefix', name: 'Subarray sum equals k', lc: 560,
  code: ['function subarraySum(a, k) {', '  const seen = new Map([[0, 1]]); let p = 0, count = 0;', '  for (const x of a) {', '    p += x;', '    count += seen.get(p - k) || 0;', '    seen.set(p, (seen.get(p) || 0) + 1);', '  }', '  return count;', '}'],
  presets: [{ a: [2, -2, 3, 1, 1], k: 3 }, { a: [1, 1, 1], k: 2 }, { a: [1, -1, 0], k: 0 }], gen: () => ({ a: R(7, -3, 5), k: R(1, -2, 6)[0] }),
  run(d) { const a = d.a, F = [], s = rec(F), seen = new Map([[0, 1]]), pre = [0]; let p = 0, count = 0;
    const b = v => v < 0 ? `(${v})` : v, times = c => c === 1 ? 'once' : `${c} times`;
    // want: the earlier total we look for. Each match in the row of totals is the start of one piece.
    const show = (i, want) => [A('a', a, { cls: x => x === i ? 'on' : x < i ? 'pre' : '', ptrs: i >= 0 && i < a.length ? [{ n: 'i', i, c: 'p1' }] : [] }), A('running totals (cell 0 is the empty start)', pre, { cls: (x, v) => i >= 0 && i < a.length && x === pre.length - 1 ? 'on' : v === want ? 'hit' : '' }), L('seen (total → how often)', [...seen].map(([k, v]) => `${k} → ${v}`), 'map')];
    s(2, `The sum of a piece is one running total minus an earlier one. We look for pairs that differ by k = ${d.k}. Total 0 is already seen once: it stands for the empty start.`, show(-1), [['k', d.k], ['count', 0]]);
    a.forEach((x, i) => {
      const was = p; p += x; pre.push(p); s(4, `Add a[${i}]: the running total is p = ${was} + ${b(x)} = ${p}.`, show(i), [['p', p], ['k', d.k], ['count', count]]);
      const t = p - d.k, add = seen.get(t) || 0, held = [...seen].map(([k, v]) => `${k} → ${v}`).join(', '); count += add;
      const from = pre.slice(0, -1).map((v, j) => v === t ? j : -1).filter(j => j >= 0), parts = from.map(j => j === i ? `index ${i}` : `index ${j} to ${i}`).join(', ');
      s(5, add ? `An earlier total must be ${p} − ${b(d.k)} = ${t}. It was seen ${times(add)}, so ${add === 1 ? 'one piece ends' : `${add} pieces end`} here: ${parts}. count = ${count}.` : `An earlier total must be ${p} − ${b(d.k)} = ${t}. It was never seen, so no piece with sum ${d.k} ends at index ${i}.`, show(i, t), [['p', p], ['p − k', t], ['count', count]],
        { ask: { q: `p is ${p} and k is ${d.k}. The map holds ${held}. We look up ${t}. What happens to count?`, right: add ? `It grows by ${add}: total ${t} was seen ${times(add)}` : `It stays: total ${t} was never seen`, wrong: add ? ['It stays: no earlier total fits', `It grows by ${add + 1}: the current total counts too`] : [`It grows by 1: the current total is ${p}`] } });
      seen.set(p, (seen.get(p) || 0) + 1); s(6, `Now store total ${p} for the values that follow. It has been seen ${times(seen.get(p))}.`, show(i), [['p', p], ['count', count]]);
    });
    s(8, `Return ${count}. Each value took one lookup and one store. Negative values are no problem, because the map keeps every earlier total.`, show(a.length), [['count', count]], { end: true }); F.res = count; return F; },
  check: (d, F, T) => F.res === T.subarraySumK(d.a, d.k) });
ALG.push({ id: 'diffarr', topic: 'prefix', name: 'Difference array for range updates', lc: 1109,
  code: ['function applyUpdates(n, updates) {', '  const d = new Array(n + 1).fill(0);', '  for (const [l, r, v] of updates) { d[l] += v; d[r + 1] -= v; }', '  const out = []; let run = 0;', '  for (let i = 0; i < n; i++) { run += d[i]; out.push(run); }', '  return out;', '}'],
  presets: [{ n: 6, u: [[1, 3, 2], [2, 5, 3], [0, 1, -1]] }, { n: 5, u: [[0, 4, 1], [1, 2, 5]] }], gen: () => { const n = 6; return { n, u: Array.from({ length: 3 }, () => { const l = Math.floor(Math.random() * n), r = l + Math.floor(Math.random() * (n - l)); return [l, r, R(1, -3, 5)[0]]; }) }; },
  run(d) { const n = d.n, F = [], s = rec(F), df = new Array(n + 1).fill(0), out = []; let run = 0;
    const show = (hl, i) => [L('updates [l, r, v]', d.u.map(x => `[${x.join(', ')}]`)), A('d (difference array)', df, { cls: x => hl && hl.includes(x) ? 'on' : '' }), A('out', out, { cls: x => x === i ? 'on' : '' })];
    s(2, `Each update “add v to [l, r]” costs O(1): +v at l and −v at r + 1. One running sum at the end applies them all.`, show(), []);
    for (const [l, r, v] of d.u) { df[l] += v; df[r + 1] -= v; s(3, `Update [${l}, ${r}, ${v}]: d[${l}] += ${v}, d[${r + 1}] −= ${v}.`, show([l, r + 1]), [['l', l], ['r', r], ['v', v]]); }
    for (let i = 0; i < n; i++) { run += df[i]; out.push(run); s(5, `run += d[${i}] → ${run}. out[${i}] = ${run}.`, show([i], i), [['i', i], ['run', run]]); }
    s(6, `Done: [${out.join(', ')}]. O(1) per update and O(n) once, instead of O(n) per update.`, show(), [], { end: true }); F.res = out; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.diffArray(d.n, d.u)) });
// ---------- sorting ----------
ALG.push({ id: 'msort', topic: 'sort', name: 'Merge sort, bottom-up', lc: 912,
  code: ['function sortArray(a) {', '  for (let w = 1; w < a.length; w *= 2)', '    for (let lo = 0; lo < a.length - w; lo += 2 * w)', '      merge(a, lo, lo + w, Math.min(lo + 2 * w, a.length));', '  return a;', '}', 'function merge(a, lo, mid, hi) {', '  const L = a.slice(lo, mid), R = a.slice(mid, hi);', '  let i = 0, j = 0, k = lo;', '  while (i < L.length && j < R.length) a[k++] = L[i] <= R[j] ? L[i++] : R[j++];', '  while (i < L.length) a[k++] = L[i++];', '  while (j < R.length) a[k++] = R[j++];', '}'],
  presets: [{ a: [36, 21, 50, 4, 75, 8, 13] }, { a: [6, 1, 4, 8, 2, 5] }, { a: [2, 1, 2] }], gen: () => ({ a: R(8, 1, 50) }),
  run(d) { const a = d.a.slice(), n = a.length, F = [], s = rec(F); let passes = 0;
    const show = (lo, mid, hi, k) => [A('a', a, { cls: x => x >= lo && x < mid ? 'sel' : x >= mid && x < hi ? 'r2' : '', ptrs: k !== undefined ? [{ n: 'written', i: k, c: 'p1' }] : [] })];
    s(2, 'Start with width w = 1: one value alone is a sorted run. Each pass merges neighbouring runs into runs twice as long.', show(-1, -1, -1), [['w', 1]]);
    for (let w = 1; w < n; w *= 2) { passes++; for (let lo = 0; lo < n - w; lo += 2 * w) { const mid = lo + w, hi = Math.min(lo + 2 * w, n);
      const Lf = a.slice(lo, mid), Rt = a.slice(mid, hi); let i = 0, j = 0, k = lo;
      s(4, `w = ${w}: merge the sorted runs [${Lf.join(', ')}] and [${Rt.join(', ')}] into indexes ${lo} to ${hi - 1}.`, show(lo, mid, hi), [['w', w], ['lo', lo], ['mid', mid], ['hi', hi]]);
      while (i < Lf.length && j < Rt.length) { const x = Lf[i], y = Rt[j], tk = x <= y, ask = { q: `The front values are ${x} in the left run and ${y} in the right run. Which one is written at index ${k}?`, opts: [`${x} from the left run`, `${y} from the right run`], ans: tk ? 0 : 1 };
        a[k] = tk ? Lf[i++] : Rt[j++]; s(10, x === y ? `Both fronts are ${x}. The left one goes to index ${k} first, so equal values keep their order. That is a stable sort.` : `The fronts are ${x} and ${y}. ${a[k]} is the smallest value left in both runs, so it goes to index ${k}.`, show(lo, mid, hi, k), [['w', w], ['i', i], ['j', j], ['k', k + 1]], { ask }); k++; }
      while (i < Lf.length) { a[k] = Lf[i++]; s(11, `The right run is used up. ${a[k]} is left in the left run, so copy it to index ${k}.`, show(lo, mid, hi, k), [['w', w], ['i', i], ['j', j], ['k', k + 1]]); k++; }
      while (j < Rt.length) { a[k] = Rt[j++]; s(12, `The left run is used up. ${a[k]} is left in the right run, so copy it to index ${k}.`, show(lo, mid, hi, k), [['w', w], ['i', i], ['j', j], ['k', k + 1]]); k++; } } }
    s(5, passes ? `One run covers the whole array: [${a.join(', ')}]. It took ${passes} pass${passes === 1 ? '' : 'es'} over ${n} values.` : `Nothing to merge. The answer is [${a.join(', ')}].`, [A('a', a, { cls: () => 'hit' })], [], { end: true }); F.res = a; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.mergeSort(d.a)) });
ALG.push({ id: 'qsel', topic: 'sort', name: 'Quickselect: k-th largest', lc: 215,
  code: ['function findKthLargest(a, k) {', '  const swap = (i, j) => { [a[i], a[j]] = [a[j], a[i]]; };', '  const target = a.length - k;', '  let lo = 0, hi = a.length - 1;', '  while (true) {', '    const pivot = a[lo + Math.floor(Math.random() * (hi - lo + 1))];', '    let left = lo, i = lo, right = hi;', '    while (i <= right) {', '      if (a[i] < pivot) swap(left++, i++);', '      else if (a[i] > pivot) swap(i, right--);', '      else i++;', '    }', '    if (target < left) hi = left - 1;', '    else if (target > right) lo = right + 1;', '    else return pivot;', '  }', '}'],
  presets: [{ a: [8, 3, 14, 5, 20, 11], k: 2 }, { a: [7, 4, 9, 2, 7, 9, 5, 4], k: 4 }, { a: [1, 2, 3, 4, 5], k: 5 }], gen: () => { const a = R(8, 1, 20); return { a, k: 1 + Math.floor(Math.random() * a.length) }; },
  run(d) { const a = d.a.slice(), n = a.length, F = [], s = rec(F), target = n - d.k; let lo = 0, hi = n - 1;
    const part = () => [A('a (grey = ruled out)', a, { cls: x => x < lo || x > hi ? 'out' : '', ptrs: [{ n: 'target', i: target, c: 'p1' }] })];
    const show = (l, i, r) => [A('before left: smaller. After right: larger', a, { cls: x => x < lo || x > hi ? 'out' : x < l ? 'sel' : x > r ? 'r2' : x < i ? 'hit' : x === i ? 'on' : '', ptrs: [{ n: 'left', i: l, c: 'p1' }, { n: 'i', i, c: 'p2' }, { n: 'right', i: r, c: 'p3' }].filter(q => q.i >= 0 && q.i < n) })];
    s(3, `In sorted order, the answer for k = ${d.k} stands at index n − k = ${target}. So find out which value belongs at index ${target}.`, part(), [['target', target]]);
    while (true) { const at = lo + ((hi - lo + 1) >> 1), p = a[at]; let l = lo, i = lo, r = hi;
      s(7, lo === hi ? `Only index ${lo} is left. Its value ${p} is the pivot.` : `Look at the indexes ${lo} to ${hi}. The random pick is index ${at} this time, so the pivot is ${p}.`, show(l, i, r), [['lo', lo], ['hi', hi], ['pivot', p]]);
      while (i <= r) { const v = a[i];
        if (v < p) { [a[i], a[l]] = [a[l], a[i]]; l++; i++; s(9, `${v} < ${p}: it goes to index ${l - 1}, with the smaller values. left and i move on.`, show(l, i, r), [['pivot', p], ['left', l], ['i', i], ['right', r]]); }
        else if (v > p) { [a[i], a[r]] = [a[r], a[i]]; r--; s(10, `${v} > ${p}: it goes to index ${r + 1}, with the larger values.${i <= r ? ` Now ${a[i]} is at index ${i}. It was not read yet, so i stays.` : ''}`, show(l, i, r), [['pivot', p], ['left', l], ['i', i], ['right', r]]); }
        else { i++; s(11, `${v} is equal to the pivot. It stays in the middle.`, show(l, i, r), [['pivot', p], ['left', l], ['i', i], ['right', r]]); } }
      const opts = ['Search only the smaller values', 'Search only the larger values', 'Return the pivot'], k = target < l ? 0 : target > r ? 1 : 2, ask = { q: `The pivot ${p} fills ${l === r ? `index ${l}` : `the indexes ${l} to ${r}`}. The answer belongs at index ${target}. What now?`, right: opts[k], wrong: opts.filter((_, x) => x !== k) }, vars = [['target', target], ['left', l], ['right', r]];
      if (k === 2) { s(15, `Index ${target} holds the pivot, so ${p} is the answer for k = ${d.k}. The rest never had to be sorted.`, [A('a', a, { cls: x => x >= l && x <= r ? 'hit' : 'out' })], [['answer', p]], { end: true, ask }); F.res = p; return F; }
      if (k) lo = r + 1; else hi = l - 1;
      s(k ? 14 : 13, `Index ${target} is ${k ? `right of ${r}` : `left of ${l}`}. Keep only ${lo === hi ? `index ${lo}` : `the indexes ${lo} to ${hi}`}. The rest can never hold the answer.`, part(), [['lo', lo], ['hi', hi]], { ask }); } },
  check: (d, F, T) => F.res === T.quickselect(d.a, d.k) });


const TM = (label, items, lo, hi, mark) => ({ t: 'time', label, items, lo, hi, mark });
const CH = (label, vals, next, o = {}) => ({ t: 'chain', label, nodes: vals.map((v, i) => ({ v, c: o.cls ? o.cls(i) || '' : '' })), next, ptrs: o.ptrs || [] });
// ---------- binary search ----------
ALG.push({ id: 'lbound', topic: 'bs', name: 'Lower bound from an invariant', lc: 35,
  code: ['function searchInsert(a, x) {', '  let lo = 0, hi = a.length;      // [lo, hi) still unknown', '  while (lo < hi) {', '    const mid = (lo + hi) >> 1;', '    if (a[mid] >= x) hi = mid;    // mid could be the answer', '    else lo = mid + 1;            // mid and everything left are too small', '  }', '  return lo;', '}'],
  presets: [{ a: [1, 3, 5, 8, 9, 12, 15, 18], x: 4 }, { a: [2, 4, 6, 8], x: 9 }, { a: [1, 3, 5, 6], x: 5 }], gen: () => ({ a: [...new Set(R(9, 1, 20))].sort((p, q) => p - q), x: R(1, 0, 22)[0] }),
  run(d) { const a = d.a, F = [], s = rec(F); let lo = 0, hi = a.length;
    const show = mid => [A('a (sorted)', a.concat(['end']), { cls: i => i < lo ? 'out' : i >= hi ? 'r2' : i === mid ? 'on' : '', ptrs: [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }].concat(mid !== undefined ? [{ n: 'mid', i: mid, c: 'p3' }] : []) })];
    s(2, `Find the first index with a value ≥ ${d.x}. One fact stays true in every round (an invariant): left of lo all values are < ${d.x}, and from hi on they are ≥ ${d.x}. The rest is not known yet.`, show(), [['x', d.x], ['lo', lo], ['hi', hi]]);
    while (lo < hi) { const mid = (lo + hi) >> 1; s(4, `mid = (${lo} + ${hi}) >> 1 = ${mid}. The value there is ${a[mid]}.`, show(mid), [['x', d.x], ['lo', lo], ['hi', hi], ['mid', mid]]);
      const ok = a[mid] >= d.x; const ask = { q: `a[mid] = ${a[mid]}, x = ${d.x}. Which bound moves?`, opts: ['hi = mid: mid could be the answer', 'lo = mid + 1: a[mid] is too small'], ans: ok ? 0 : 1 };
      if (ok) { hi = mid; s(5, `${a[mid]} ≥ ${d.x}: index ${mid} could be the first such place, so keep it: hi = ${hi}.`, show(), [['x', d.x], ['lo', lo], ['hi', hi]], { ask }); } else { lo = mid + 1; s(6, `${a[mid]} < ${d.x}: the value at index ${mid} and all values left of it are too small: lo = ${lo}.`, show(), [['x', d.x], ['lo', lo], ['hi', hi]], { ask }); } }
    s(8, `lo and hi meet at ${lo}. ${lo === a.length ? `Every value is smaller than ${d.x}, so its place is the end` : a[lo] === d.x ? `a[${lo}] is ${d.x}, so the target is found` : `a[${lo}] = ${a[lo]} is the first value ≥ ${d.x}. ${d.x} is missing, and this is the place to insert it`}. Return ${lo}.`, show(), [['answer', lo]], { end: true }); F.res = lo; return F; },
  check: (d, F, T) => F.res === T.lowerBound(d.a, d.x) });
ALG.push({ id: 'koko', topic: 'bs', name: 'Binary search on the answer', lc: 875,
  code: ['function minEatingSpeed(piles, h) {', '  let lo = 1, hi = Math.max(...piles);', '  while (lo < hi) {', '    const mid = Math.floor((lo + hi) / 2);', '    if (hoursAt(mid) <= h) hi = mid;   // fast enough: try slower', '    else lo = mid + 1;                // too slow', '  }', '  return lo;', '}'],
  presets: [{ p: [8, 3, 14, 8], h: 6 }, { p: [4, 9, 6], h: 3 }, { p: [3, 5, 2], h: 20 }], gen: () => { const p = R(4, 2, 15); return { p, h: p.length + Math.floor(Math.random() * 6) }; },
  run(d) { const p = d.p, F = [], s = rec(F), each = k => p.map(x => Math.ceil(x / k)); let lo = 1, hi = Math.max(...p); const sp = Array.from({ length: hi }, (_, i) => i + 1), known = new Map();
    const show = mid => [L('piles', p), A('candidate speeds', sp, { cls: i => known.has(i + 1) ? (known.get(i + 1) ? 'hit' : 'bad') : (i + 1 < lo || i + 1 > hi) ? 'out' : i + 1 === mid ? 'on' : '', ptrs: [{ n: 'lo', i: lo - 1, c: 'p1' }, { n: 'hi', i: hi - 1, c: 'p2' }].concat(mid ? [{ n: 'mid', i: mid - 1, c: 'p3' }] : []) })];
    s(2, `The answer is a speed from 1 to ${hi}, the largest pile. “Can Koko finish within ${d.h} hours?” is no for slow speeds and yes for fast ones, so binary search the first yes.`, show(), [['h', d.h], ['lo', lo], ['hi', hi]]);
    while (lo < hi) { const mid = Math.floor((lo + hi) / 2), e = each(mid), t = e.reduce((x, y) => x + y, 0);
      s(4, `The middle of ${lo} and ${hi} is ${mid}. How many hours does speed ${mid} need?`, show(mid), [['h', d.h], ['lo', lo], ['hi', hi], ['mid', mid]]);
      s(11, `Speed ${mid}: divide each pile by ${mid} and round up. ${e.length > 1 ? `The piles need ${e.join(' + ')} = ${t} hours` : `The pile needs ${t} hours`}.`, show(mid), [['h', d.h], ['speed', mid], ['hours', t]]);
      const ok = t <= d.h; known.set(mid, ok); const ask = { q: `Speed ${mid} needs ${t} hours, limit ${d.h}. Next?`, opts: ['Fast enough: hi = mid, try slower', 'Too slow: lo = mid + 1'], ans: ok ? 0 : 1 };
      if (ok) { hi = mid; s(5, `${t} ≤ ${d.h}: speed ${mid} works, and so does every faster one. Keep ${mid} and look for a slower one: hi = ${mid}.`, show(), [['h', d.h], ['lo', lo], ['hi', hi]], { ask }); } else { lo = mid + 1; s(6, `${t} > ${d.h}: speed ${mid} is too slow, and so is every slower one: lo = ${lo}.`, show(), [['h', d.h], ['lo', lo], ['hi', hi]], { ask }); } }
    s(8, `lo and hi meet at ${lo}. Every slower speed fails, so ${lo} is the smallest speed that works.`, show(), [['answer', lo]], { end: true }); F.res = lo; return F; },
  check: (d, F, T) => F.res === T.minFeasible(1, Math.max(...d.p), k => d.p.reduce((t, x) => t + Math.ceil(x / k), 0) <= d.h) });
// ---------- intervals ----------
ALG.push({ id: 'mergeiv', topic: 'intervals', name: 'Merge intervals', lc: 56,
  code: ['function merge(intervals) {', '  intervals.sort((x, y) => x[0] - y[0]);', '  const out = [];', '  for (const [a, b] of intervals) {', '    const last = out[out.length - 1];', '    if (last && a <= last[1]) last[1] = Math.max(last[1], b);', '    else out.push([a, b]);', '  }', '  return out;', '}'],
  presets: [{ iv: [[5, 9], [13, 15], [1, 3], [9, 11], [6, 7]] }, { iv: [[1, 4], [4, 5], [6, 7], [0, 2]] }, { iv: [[2, 3], [4, 6], [1, 10]] }], gen: () => ({ iv: Array.from({ length: 5 }, () => { const a = R(1, 0, 16)[0]; return [a, a + R(1, 1, 4)[0]]; }) }),
  run(d) { const iv = d.iv.map(x => x.slice()).sort((x, y) => x[0] - y[0]), F = [], s = rec(F), out = []; const lo = Math.min(...iv.map(x => x[0])), hi = Math.max(...iv.map(x => x[1]));
    const show = cur => [TM('input, sorted by start', iv.map((x, i) => ({ a: x[0], b: x[1], c: i === cur ? 'on' : i < cur ? 'pre' : '', lab: `[${x[0]}, ${x[1]}]` })), lo, hi), TM('merged output', out.map(x => ({ a: x[0], b: x[1], c: 'hit', lab: `[${x[0]}, ${x[1]}]` })), lo, hi)];
    s(2, 'Sort by start. Then walk once from left to right and build the merged output, which is still empty.', show(-1), []);
    iv.forEach(([a, b], i) => { const last = out[out.length - 1];
      if (!last) { out.push([a, b]); s(7, `The output is empty, so [${a}, ${b}] becomes the first merged interval.`, show(i), [['a', a], ['b', b]]); return; }
      const [ls, end] = last, ov = a <= end, vars = [['a', a], ['b', b], ['last end', end]];
      const ask = { q: `[${a}, ${b}] against the last merged interval [${ls}, ${end}]. Overlap?`, opts: ['Yes: join it to the last one', 'No: start a new one'], ans: ov ? 0 : 1 };
      if (ov) { last[1] = Math.max(end, b); s(6, `[${a}, ${b}] starts at ${a}, and ${a} ≤ ${end}: they ${a === end ? 'touch' : 'overlap'}. ${last[1] > end ? `The end grows from ${end} to ${last[1]}` : `The end stays ${end}, because ${b} is not larger`}: [${ls}, ${last[1]}].`, show(i), vars, { ask }); }
      else { out.push([a, b]); s(7, `[${a}, ${b}] starts at ${a}, after the last end ${end}. There is a gap, so it starts a new merged interval.`, show(i), vars, { ask }); } });
    s(9, `${iv.length} interval${iv.length === 1 ? "" : "s"} became ${out.length}: ${out.map(x => `[${x[0]}, ${x[1]}]`).join(", ")}.`, show(iv.length), [], { end: true }); F.res = out; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.mergeIntervals(d.iv)) });
ALG.push({ id: 'rooms', topic: 'intervals', name: 'Meeting rooms by event sweep', lc: 253,
  code: ['function minMeetingRooms(iv) {', '  const ev = [];', '  for (const [a, b] of iv) ev.push([a, 1], [b, -1]);', '  ev.sort((x, y) => x[0] - y[0] || x[1] - y[1]);   // ends first on ties', '  let cur = 0, best = 0;', '  for (const [, d] of ev) { cur += d; best = Math.max(best, cur); }', '  return best;', '}'],
  presets: [{ iv: [[1, 6], [2, 4], [4, 8], [5, 7]] }, { iv: [[0, 9], [1, 2], [3, 4], [5, 6]] }, { iv: [[1, 3], [3, 5], [5, 8]] }], gen: () => ({ iv: Array.from({ length: 5 }, () => { const a = R(1, 0, 14)[0]; return [a, a + R(1, 1, 5)[0]]; }) }),
  run(d) { const iv = d.iv, F = [], s = rec(F), ev = []; for (const [a, b] of iv) ev.push([a, 1], [b, -1]); ev.sort((x, y) => x[0] - y[0] || x[1] - y[1]); let cur = 0, best = 0; const lo = Math.min(...iv.map(x => x[0])), hi = Math.max(...iv.map(x => x[1]));
    const show = (k, t) => [TM('meetings', iv.map(x => ({ a: x[0], b: x[1], c: t !== undefined && x[0] <= t && t < x[1] ? 'on' : '', lab: `[${x[0]}, ${x[1]}]` })), lo, hi, t), L('events (time, +1 start / −1 end)', ev.map(([tt, dd], i) => `${i === k ? "▶ " : ""}(${tt}, ${dd > 0 ? "+1" : "−1"})`))];
    const rooms = n => `${n} room${n === 1 ? "" : "s"}`;
    s(4, 'Each meeting becomes +1 at its start and −1 at its end. Sort by time, and put ends before starts at the same time: a meeting that ends frees its room for one that starts at that moment.', show(-1), [['events', ev.length]]);
    ev.forEach(([t, dd], k) => { const was = best; cur += dd; best = Math.max(best, cur);
      const ask = dd > 0 && k ? { ask: { q: `Time ${t}: a meeting starts while ${cur - 1} ${cur === 2 ? "is" : "are"} running. The highest count so far is ${was}. Does it change?`, right: best > was ? `Yes: it becomes ${best}` : `No: it stays ${was}`, wrong: [best > was ? `No: it stays ${was}` : `Yes: it becomes ${was + 1}`] } } : {};
      s(6, dd > 0 ? `Time ${t}: a meeting starts, so ${rooms(cur)} in use. ${best > was ? `That is the highest count so far: best = ${best}` : `best stays ${best}, because a room was free`}.` : `Time ${t}: a meeting ends and frees its room. ${rooms(cur)} still in use; best stays ${best}.`, show(k, t), [['time', t], ['cur', cur], ['best', best]], ask); });
    s(7, `At most ${best} meeting${best === 1 ? " was" : "s were"} running at the same time, so ${rooms(best)} ${best === 1 ? "is" : "are"} needed and also enough.`, show(-1), [['best', best]], { end: true }); F.res = best; return F; },
  check: (d, F, T) => F.res === T.minRooms(d.iv) });
// ---------- stacks ----------
ALG.push({ id: 'ngreater', topic: 'stack', name: 'Next greater element (monotonic stack)', lc: 739,
  code: ['function nextGreater(a) {', '  const res = new Array(a.length).fill(-1), st = [];  // indices', '  for (let i = 0; i < a.length; i++) {', '    while (st.length && a[st[st.length - 1]] < a[i])', '      res[st.pop()] = a[i];', '    st.push(i);', '  }', '  return res;', '}'],
  presets: [{ a: [73, 74, 75, 71, 69, 72, 76, 73] }, { a: [2, 1, 2, 4, 3] }], gen: () => ({ a: R(8, 1, 9) }),
  run(d) { const a = d.a, F = [], s = rec(F), res = new Array(a.length).fill(-1), st = [];
    const show = i => [A('a', a, { cls: x => x === i ? 'on' : st.includes(x) ? 'sel' : '', ptrs: i < a.length ? [{ n: 'i', i, c: 'p1' }] : [] }), L('stack (index: value), top on the right', st.map(x => `${x}: ${a[x]}`), 'stack'), A('res', res, { cls: x => res[x] !== -1 ? 'hit' : '' })];
    s(2, 'The stack holds indices still waiting for a greater value, in decreasing order of value. A new larger value answers all smaller ones on top.', show(-1), []);
    for (let i = 0; i < a.length; i++) { s(3, `Look at a[${i}] = ${a[i]}.`, show(i), [['i', i]]);
      while (st.length && a[st[st.length - 1]] < a[i]) { const j = st.pop(); res[j] = a[i]; s(5, `${a[j]} < ${a[i]}: index ${j} has found its next greater value. Pop it.`, show(i), [['i', i]]); }
      st.push(i); s(6, `Push index ${i}. The stack stays decreasing.`, show(i), [['i', i]]); }
    s(8, 'Indices left on the stack have no greater value: −1. Each index is pushed and popped once: O(n).', show(a.length), [], { end: true }); F.res = res; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.nextGreater(d.a)) });
ALG.push({ id: 'histo', topic: 'stack', name: 'Largest rectangle in a histogram', lc: 84,
  code: ['function largestRectangleArea(h) {', '  const st = [], H = h.concat([0]); let best = 0;  // 0 flushes the stack', '  for (let i = 0; i < H.length; i++) {', '    while (st.length && H[st[st.length - 1]] >= H[i]) {', '      const top = H[st.pop()];', '      const left = st.length ? st[st.length - 1] : -1;', '      best = Math.max(best, top * (i - left - 1));', '    }', '    st.push(i);', '  }', '  return best;', '}'],
  presets: [{ h: [3, 1, 6, 7, 2, 4] }, { h: [3, 5] }, { h: [3, 3, 3] }], gen: () => ({ h: R(7, 0, 7) }),
  run(d) { const H = d.h.concat([0]), F = [], s = rec(F), st = []; let best = 0, bestR = null;
    const show = (i, rect) => [B('heights (the last bar, 0, was added by the code)', H, { cls: x => rect && x > rect[0] && x < rect[1] ? 'sel' : bestR && x > bestR[0] && x < bestR[1] ? 'best' : x === i ? 'on' : '', ptrs: i < H.length ? [{ n: 'i', i, c: 'p1' }] : [] }), L('stack (index: height)', st.map(x => `${x}: ${H[x]}`), 'stack')];
    let asks = 0;
    s(2, 'Add a bar of height 0 at the end. The stack will hold bars whose rectangle can still grow to the right.', show(-1), [['best', 0]]);
    for (let i = 0; i < H.length; i++) { const t0 = st.length ? st[st.length - 1] : -1;
      s(3, `Bar ${i} has height ${H[i]}. ${t0 < 0 ? 'No bar is waiting on the stack.' : H[t0] >= H[i] ? `Bar ${t0} on top has height ${H[t0]}, so ${H[t0] > H[i] ? 'its rectangle cannot go past this lower bar' : 'the two are equal, and bar ' + i + ' can take over'}.` : `Bar ${t0} on top is lower (${H[t0]}), so its rectangle can go on through bar ${i}.`}`, show(i), [['i', i], ['best', best]]);
      while (st.length && H[st[st.length - 1]] >= H[i]) { const j = st.pop(), top = H[j], left = st.length ? st[st.length - 1] : -1, area = top * (i - left - 1), better = area > best; if (better) { best = area; bestR = [left, i]; }
        s(7, `Pop bar ${j}, height ${top}. ${left < 0 ? 'Nothing is left below it on the stack, so it reaches back to bar 0' : `The new top is bar ${left}, so it starts at bar ${left + 1}`} and ends at bar ${i - 1}. Area ${top} × ${i - left - 1} = ${area}. ${better ? 'That is a new best.' : `best stays ${best}.`}`, show(i, [left, i]), [['i', i], ['left', left], ['area', area], ['best', best]], i - left - 1 > 1 && left >= 0 && !asks++ ? { ask: { q: `Bar ${j} (height ${top}) is popped because of bar ${i}. The new top is bar ${left}. Which bars does its rectangle cover?`, right: `Bars ${left + 1} to ${i - 1}: both borders stay outside`, wrong: [`Bars ${left} to ${i}: both borders count too`, `Only bar ${j}: the one that was popped`] } } : {}); }
      st.push(i); s(9, i === H.length - 1 ? `Push bar ${i}, the extra one. The loop is over.` : `Push bar ${i}. ${st.length > 1 ? `The heights on the stack rise: ${st.map(x => H[x]).join(', ')}.` : 'It is alone on the stack.'} It waits for a lower bar.`, show(i), [['i', i], ['best', best]]); }
    s(11, `Every bar was measured once at its full height. The largest area is ${best}.`, show(H.length), [['best', best]], { end: true }); F.res = best; return F; },
  check: (d, F, T) => F.res === T.largestRect(d.h) });
ALG.push({ id: 'wmax', topic: 'stack', name: 'Sliding window maximum (monotonic deque)', lc: 239,
  code: ['function maxSlidingWindow(a, k) {', '  const dq = [], out = []; let head = 0;          // indices, values decreasing', '  for (let i = 0; i < a.length; i++) {', '    while (dq.length > head && a[dq[dq.length - 1]] <= a[i]) dq.pop();', '    dq.push(i);', '    if (dq[head] <= i - k) head++;               // front left the window', '    if (i >= k - 1) out.push(a[dq[head]]);', '  }', '  return out;', '}'],
  presets: [{ a: [1, 3, -1, -3, 2, 5, 4], k: 3 }, { a: [9, 8, 7, 6, 5, 4], k: 2 }, { a: [5, 5, 2], k: 3 }], gen: () => ({ a: R(9, 0, 9), k: 2 + Math.floor(Math.random() * 3) }),
  run(d) { const a = d.a, k = d.k, F = [], s = rec(F), dq = [], out = []; let head = 0;
    const show = i => [A('a', a, { cls: x => i >= a.length ? 'pre' : dq.length > head && x === dq[head] ? (x > i - k ? 'hit' : 'bad') : x === i ? 'on' : x > i - k && x < i ? 'sel' : '', ptrs: i >= 0 && i < a.length ? [{ n: 'i', i, c: 'p1' }] : [] }), L('deque (index: value), front on the left', dq.slice(head).map(x => `${x}: ${a[x]}`), 'queue'), L('out', out)];
    const held = () => dq.slice(head).map(x => a[x]);
    s(2, `The window has ${k} place${k === 1 ? '' : 's'}. The deque will hold indexes. Their values fall from front to back, so the front is always the largest.`, show(-1), [['k', k]]);
    for (let i = 0; i < a.length; i++) {
      const was = held(), gone = []; while (dq.length > head && a[dq[dq.length - 1]] <= a[i]) gone.push(a[dq.pop()]);
      const none = 'Remove nothing', right = gone.length ? `Remove ${gone.join(' and ')}` : none, back = was[was.length - 1];
      const wrong = !gone.length ? [`Remove ${back}`].concat(was.length > 1 ? ['Remove every value'] : []) : [none].concat(gone.length < was.length ? ['Remove every value'] : was.length > 1 ? [`Remove only ${back}`] : []);
      s(4, gone.length ? `${gone.join(' and ')} ${gone.length === 1 ? 'is' : 'are'} not larger than the new ${a[i]}, so pop ${gone.length === 1 ? 'it' : 'them'}.` : was.length ? `The back value ${back} is larger than ${a[i]}, so nothing is popped. ${a[i]} may still be a maximum after ${back} has left.` : 'The deque is empty, so there is nothing to pop.', show(i), [['i', i], ['a[i]', a[i]]], was.length ? { ask: { q: `The deque holds ${was.length > 1 ? 'the values' : 'only the value'} ${was.join(', ')}${was.length > 1 ? ' from front to back' : ''}. ${a[i]} comes in. What happens at the back?`, right, wrong } } : {});
      dq.push(i); s(5, `Push index ${i} at the back. ${gone.length ? `What was popped is not larger and would leave the window earlier, so it can never be the maximum again.` : ''} The deque now holds ${held().join(', ')}.`.replace('  ', ' '), show(i), [['i', i], ['a[i]', a[i]]]);
      if (dq[head] <= i - k) { const old = dq[head]; head++; s(6, `The window starts at index ${i - k + 1}, so the front index ${old} is outside. Move head forward: the next largest, ${a[dq[head]]}, is now the front.`, show(i), [['i', i], ['i − k', i - k]]); }
      if (i >= k - 1) { out.push(a[dq[head]]); s(7, `The window from index ${i - k + 1} to ${i} is full. Its maximum is the front value, ${a[dq[head]]}.`, show(i), [['i', i], ['front', dq[head]]]); } }
    s(9, `Return [${out.join(', ')}]. Each index was pushed once and left at most once, so the time is O(n).`, show(a.length), [], { end: true }); F.res = out; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.windowMax(d.a, d.k)) });
// ---------- linked lists ----------
ALG.push({ id: 'revll', topic: 'll', name: 'Reverse a linked list', lc: 206,
  code: ['function reverseList(head) {', '  let prev = null, cur = head;', '  while (cur) {', '    const next = cur.next;   // save the rest first', '    cur.next = prev;         // turn the arrow around', '    prev = cur;', '    cur = next;', '  }', '  return prev;', '}'],
  presets: [{ a: [1, 2, 3, 4, 5] }, { a: [7, 9] }, { a: [6] }], gen: () => ({ a: R(5, 1, 9) }),
  run(d) { const n = d.a.length, nx = d.a.map((_, i) => i + 1 < n ? i + 1 : -1), F = [], s = rec(F), V = i => i === -1 ? 'null' : d.a[i]; let prev = -1, cur = 0;
    const ptr = () => [].concat(prev >= 0 ? [{ n: 'prev', i: prev, c: 'p1' }] : []).concat(cur >= 0 && cur < n ? [{ n: 'cur', i: cur, c: 'p2' }] : []);
    const show = () => [CH('list (arrows show next)', d.a, nx.slice(), { cls: i => i <= prev && prev >= 0 && i >= 0 && (cur === -1 || i < cur) ? 'pre' : '', ptrs: ptr() })];
    s(2, `prev starts at null, because nothing is reversed yet. cur starts at the head, node ${d.a[0]}. Each round turns one arrow around.`, show(), [['prev', 'null'], ['cur', d.a[0]]]);
    while (cur !== -1) { const next = nx[cur]; s(4, next === -1 ? `Save next = null: node ${d.a[cur]} is the last node, so this is the last round.` : `Save next = ${d.a[next]}. The arrow of node ${d.a[cur]} is the only way to node ${d.a[next]}, so remember that node first.`, show(), [['prev', V(prev)], ['cur', V(cur)], ['next', V(next)]]);
      const ask = prev === -1 ? {} : { ask: { q: `cur is node ${d.a[cur]}. Its arrow ${next === -1 ? 'is null' : `leads to node ${d.a[next]}`}. What happens to this arrow now?`, opts: [`It turns to node ${d.a[prev]}, the node before`, next === -1 ? 'It stays null, because the list ends here' : `It stays on node ${d.a[next]} until the loop ends`, next === -1 ? `It turns to node ${d.a[cur]} itself` : 'It becomes null, as in the first round'], ans: 0 } };
      nx[cur] = prev; s(5, prev === -1 ? `cur.next = prev: node ${d.a[cur]} now points to null, because it will be the last node.` : `cur.next = prev: node ${d.a[cur]} now points back to ${d.a[prev]}.`, show(), [['prev', V(prev)], ['cur', V(cur)], ['next', V(next)]], ask);
      prev = cur; cur = next; s(7, `Move both on: prev = ${V(prev)} leads the reversed part, and cur = ${V(cur)} ${cur === -1 ? 'means that no node is left' : 'leads the rest'}.`, show(), [['prev', V(prev)], ['cur', V(cur)]]); }
    s(9, `cur is null, so every arrow is turned. Return prev: node ${d.a[prev]} is the new head.`, show(), [], { end: true }); const out = []; let p = prev; while (p !== -1) { out.push(d.a[p]); p = nx[p]; } F.res = out; return F; },
  check: (d, F) => JSON.stringify(F.res) === JSON.stringify(d.a.slice().reverse()) });
ALG.push({ id: 'floydll', topic: 'll', name: 'Cycle detection and cycle start', lc: 142,
  code: ['function detectCycle(head) {', '  let slow = head, fast = head;', '  while (fast && fast.next) {', '    slow = slow.next; fast = fast.next.next;', '    if (slow === fast) {', '      slow = head;                       // phase 2', '      while (slow !== fast) { slow = slow.next; fast = fast.next; }', '      return slow;                       // cycle entry', '    }', '  }', '  return null;', '}'],
  presets: [{ a: [3, 2, 0, -4, 5, 8], pos: 1 }, { a: [1, 2, 3, 4], pos: -1 }, { a: [1, 2, 3, 4, 5, 6, 7], pos: 3 }], gen: () => ({ a: R(7, 1, 9), pos: Math.random() < 0.8 ? Math.floor(Math.random() * 6) : -1 }),
  run(d) { const n = d.a.length, nx = d.a.map((_, i) => i + 1 < n ? i + 1 : d.pos), F = [], s = rec(F); let slow = 0, fast = 0;
    const show = (ph) => [CH(d.pos >= 0 ? `list (the last node points back to index ${d.pos})` : 'list (no cycle)', d.a, nx, { cls: i => i === d.pos ? 'r2' : '', ptrs: [{ n: 'slow', i: slow, c: 'p1' }].concat(fast >= 0 ? [{ n: 'fast', i: fast, c: 'p2' }] : []) })];
    s(2, 'slow moves one step, fast moves two. If there is a cycle, fast laps slow and they meet inside it.', show(1), []);
    while (fast !== -1 && nx[fast] !== -1) { slow = nx[slow]; fast = nx[nx[fast]]; s(4, `slow → index ${slow}, fast → ${fast === -1 ? 'null' : 'index ' + fast}.`, show(1), [['slow', slow], ['fast', fast]]);
      if (slow === fast) { s(5, `They meet at index ${slow}: there is a cycle.`, show(1), [['meet', slow]]); slow = 0; s(6, 'Phase 2: restart slow at the head. The head is as far from the cycle entry as the meeting point is (going around the cycle).', show(2), [['slow', slow], ['fast', fast]]);
        while (slow !== fast) { slow = nx[slow]; fast = nx[fast]; s(7, `Both move one step: slow = ${slow}, fast = ${fast}.`, show(2), [['slow', slow], ['fast', fast]]); }
        s(8, `They meet at index ${slow}: the start of the cycle. O(n) time, O(1) space.`, show(2), [['entry', slow]], { end: true }); F.res = slow; return F; } }
    s(11, 'fast reached the end: no cycle. Return null.', show(1), [], { end: true }); F.res = -1; return F; },
  check: (d, F) => F.res === d.pos });
// ---------- backtracking ----------
ALG.push({ id: 'subsets', topic: 'bt', name: 'Subsets: include or exclude', lc: 78,
  code: ['function subsets(a) {', '  const out = [], path = [];', '  const go = i => {', '    if (i === a.length) { out.push([...path]); return; }', '    path.push(a[i]); go(i + 1); path.pop();   // include a[i]', '    go(i + 1);                                // exclude a[i]', '  };', '  go(0);', '  return out;', '}'],
  presets: [{ a: [1, 2, 3] }, { a: [4, 5] }, { a: [] }], gen: () => ({ a: [...new Set(R(3, 1, 9))] }),
  run(d) { const a = d.a, F = [], s = rec(F), out = [], path = [], calls = [];
    const show = i => [A('a', a, { cls: x => x < i ? 'pre' : '', ptrs: i < a.length ? [{ n: 'i', i, c: 'p1' }] : [] }), L('call stack (newest call on top)', calls.slice(), 'stack'), L('path', path), L('results', out.map(x => `[${x.join(',')}]`))];
    const P = () => `[${path.join(', ')}]`;
    s(2, `Every number is either in or out of a subset. Answer that for each number, and one subset is ready. ${a.length ? `${a.length === 1 ? '1 number gives' : `${a.length} numbers give`} ${2 ** a.length} lists of answers.` : 'Here there is no number to ask about.'}`, show(0), [['n', a.length]]);
    const go = i => { calls.push(`go(${i})  path=[${path.join(',')}]`);
      if (i === a.length) { out.push([...path]); s(4, `i = ${i}: every number has its answer. Save a copy of ${P()}.${a.length ? ' A copy, because the path will change again.' : ''}`, show(i), [['i', i], ['subsets', out.length]]); calls.pop(); return; }
      path.push(a[i]); s(5, `Take ${a[i]}: the path is ${P()}. ${i + 1 < a.length ? `go(${i + 1}) now decides about ${a[i + 1]}` : 'That was the last number'}.`, show(i), [['i', i]]); go(i + 1); path.pop();
      s(5, `Back from go(${i + 1}). Take ${a[i]} out again: the path is ${P()}, as it was before ${a[i]} was added.`, show(i), [['i', i]], i === a.length - 1 ? { ask: { q: `[${path.concat(a[i]).join(', ')}] is saved and the call has returned. What happens next?`, right: `Remove ${a[i]}, then go on without it`, wrong: [`Empty the path and start again without ${a[0]}`, 'Go back to the first number and take it again'] } } : {});
      const later = a.length - 1 - i;
      s(6, `Leave ${a[i]} out. go(${i + 1}) runs with the path ${P()}.`, show(i), [['i', i]], later === 1 ? { ask: { q: `The path is ${P()}, ${a[i]} is left out, and only ${a[i + 1]} is still open. How many subsets will the call go(${i + 1}) save?`, right: '2: with the last number and without it', wrong: ['1: the path as it is now', `${2 ** a.length}: all subsets of the input`] } } : {}); go(i + 1); calls.pop(); };
    go(0); s(9, a.length ? `${out.length} subsets: ${a.map(() => 2).join(' × ')} = ${out.length}, two answers for each number.` : 'No numbers means no choice to make. The one subset is the empty one, so the answer is [[]] and not [].', show(a.length), [['subsets', out.length]], { end: true }); F.res = out; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.subsets(d.a)) });
ALG.push({ id: 'combsum', topic: 'bt', name: 'Combination sum with pruning', lc: 39,
  code: ['function combinationSum(c, target) {', '  c.sort((x, y) => x - y); const out = [], path = [];', '  const go = (start, rem) => {', '    if (rem === 0) { out.push([...path]); return; }', '    for (let i = start; i < c.length && c[i] <= rem; i++) {   // prune', '      path.push(c[i]); go(i, rem - c[i]); path.pop();        // i, not i + 1: reuse allowed', '    }', '  };', '  go(0, target);', '  return out;', '}'],
  presets: [{ c: [2, 3, 6, 7], t: 7 }, { c: [2, 3, 5], t: 8 }, { c: [5, 3], t: 4 }], gen: () => ({ c: [...new Set(R(3, 2, 6))], t: R(1, 5, 10)[0] }),
  run(d) { const c = d.c.slice().sort((x, y) => x - y), F = [], s = rec(F), out = [], path = [];
    const show = (i, rem) => [A('candidates (sorted)', c, { cls: x => x === i ? 'on' : rem !== undefined && c[x] > rem ? 'out' : '' }), L('path', path), L('results', out.map(x => `[${x.join(',')}]`))];
    const P = () => `[${path.join(', ')}]`; let stops = 0;
    s(2, `Sort first: [${c.join(', ')}]. In rising order, one candidate that is too big proves that all later ones are too big.`, show(-1), [['target', d.t]]);
    const go = (start, rem) => { if (rem === 0) { out.push([...path]); s(4, `Nothing is missing any more: ${path.join(' + ')} = ${d.t}. Save a copy of ${P()}.`, show(-1, rem), [['start', start], ['rem', rem]]); return; }
      for (let i = start; i < c.length; i++) { if (c[i] > rem) { s(5, `The path is ${P()} and ${rem} is missing. ${c[i]} is bigger than ${rem}${i < c.length - 1 ? ', and so is every later candidate' : ''}. Stop this loop.`, show(i, rem), [['start', start], ['i', i], ['rem', rem]], i > start && i < c.length - 1 && !stops++ ? { ask: { q: `The path is ${P()}, ${rem} is missing, and the next candidate is ${c[i]}. What happens?`, right: 'The loop stops, later candidates are too big as well', wrong: [`${c[i]} is skipped and the loop tries ${c[i + 1]}`, 'The path is saved, because nothing more fits'] } } : {}); break; }
        path.push(c[i]); const left = rem - c[i];
        s(6, `Take ${c[i]}: the path is ${P()} and ${left ? `${left} is still missing` : 'nothing is missing'}.${path.length > 1 && c[i] <= left ? ` The next call starts at index ${i} again, so ${c[i]} may come once more.` : ''}`, show(i, left), [['start', start], ['i', i], ['rem', left]], path.length === 2 && i === start && i < c.length - 2 ? { ask: { q: `${path[0]} was just taken and ${rem} is missing. Which candidate does the next call try first?`, right: `${c[i]} again, because reuse is allowed`, wrong: [`${c[i + 1]}, the one after it`, `${c[c.length - 1]}, the biggest one`] } } : {});
        go(i, left); path.pop(); s(6, `Back from that call. Remove ${c[i]}: the path is ${P()} and ${rem} is missing again.`, show(i, rem), [['start', start], ['i', i], ['rem', rem]]); } };
    go(0, d.t); s(10, out.length ? `${out.length} group${out.length === 1 ? '' : 's'} with sum ${d.t}: ${out.map(x => `[${x.join(', ')}]`).join(', ')}.` : `No group adds up to ${d.t}, so the answer is an empty list.`, show(-1), [['groups', out.length]], { end: true }); F.res = out; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.combinationSum(d.c, d.t)) });


// tree helpers: build from level order, layout by inorder index
function buildTree(lv) { if (!lv.length || lv[0] === null) return { nodes: [], root: -1 }; const nodes = [{ v: lv[0], l: -1, r: -1 }]; const q = [0]; let i = 1, h = 0;
  while (h < q.length && i < lv.length) { const p = q[h++]; if (i < lv.length && lv[i] !== null) { nodes.push({ v: lv[i], l: -1, r: -1 }); nodes[p].l = nodes.length - 1; q.push(nodes.length - 1); } i++; if (i < lv.length && lv[i] !== null) { nodes.push({ v: lv[i], l: -1, r: -1 }); nodes[p].r = nodes.length - 1; q.push(nodes.length - 1); } i++; }
  let k = 0; const lay = (x, dep) => { if (x < 0) return; lay(nodes[x].l, dep + 1); nodes[x].x = k++; nodes[x].y = dep; lay(nodes[x].r, dep + 1); }; lay(0, 0); return { nodes, root: 0 }; }
const TR = (label, tr, cls, lab) => ({ t: 'tree', label, nodes: tr.nodes.map((n, i) => ({ id: i, v: n.v, x: n.x, y: n.y, c: cls ? cls(i) || '' : '', lab: lab ? lab(i) || '' : '' })), edges: tr.nodes.flatMap((n, i) => [n.l, n.r].filter(x => x >= 0).map(x => [i, x])) });
const toObj = tr => { const mk = i => i < 0 ? null : { val: tr.nodes[i].v, left: mk(tr.nodes[i].l), right: mk(tr.nodes[i].r) }; return mk(tr.root); };
// A random tree as a level-order list with up to n entries. `free` counts the child places that are still open, so no value lands below a missing node.
const randLevel = (n, lo, hi) => { const a = [R(1, lo, hi)[0]]; let free = 2; while (a.length < n && free > 0) { const gap = Math.random() < 0.2; a.push(gap ? null : R(1, lo, hi)[0]); free += gap ? -1 : 1; } while (a[a.length - 1] === null) a.pop(); return a; };
const bstLevel = () => { const vals = [...new Set(R(7, 1, 30))]; let root = null; const ins = (n, v) => n ? (v < n.v ? (n.l = ins(n.l, v), n) : (n.r = ins(n.r, v), n)) : { v, l: null, r: null }; vals.forEach(v => root = ins(root, v)); const out = [], q = [root]; while (q.length) { const n = q.shift(); out.push(n ? n.v : null); if (n) q.push(n.l, n.r); } while (out[out.length - 1] === null) out.pop(); if (Math.random() < 0.5 && out.length > 2) { const i = 1 + Math.floor(Math.random() * (out.length - 1)); if (out[i] !== null) out[i] = R(1, 1, 30)[0]; } return out; };
ALG.push({ id: 'level', topic: 'tree', name: 'Level order traversal (BFS)', lc: 102,
  code: ['function levelOrder(root) {', '  if (!root) return [];', '  const out = []; let q = [root];', '  while (q.length) {', '    out.push(q.map(n => n.val));', '    const next = [];', '    for (const n of q) { if (n.left) next.push(n.left); if (n.right) next.push(n.right); }', '    q = next;', '  }', '  return out;', '}'],
  presets: [{ lv: [3, 9, 20, null, null, 15, 7] }, { lv: [1, 2, 3, 4, 5, null, 6, 7] }, { lv: [] }], gen: () => ({ lv: randLevel(9, 1, 9) }),
  run(d) { const tr = buildTree(d.lv), F = [], s = rec(F), out = [], done = new Set(); let q = tr.root >= 0 ? [tr.root] : [], depth = 0;
    const list = ids => `[${ids.map(i => tr.nodes[i].v).join(', ')}]`;
    const show = (cur, nextq) => [TR('tree', tr, i => cur && cur.includes(i) ? 'on' : nextq && nextq.includes(i) ? 'sel' : done.has(i) ? 'pre' : ''), L('current level (queue)', (cur || []).map(i => tr.nodes[i].v), 'queue'), L('output', out.map(x => `[${x.join(',')}]`))];
    if (!q.length) { s(2, 'The root is missing, so the tree has no levels. Return an empty list.', show(q), [], { end: true }); F.res = out; return F; }
    s(3, `The queue starts with only the root ${tr.nodes[q[0]].v}. It will always hold exactly one whole level, from left to right.`, show(q), [['depth', 0]]);
    while (q.length) { out.push(q.map(i => tr.nodes[i].v)); q.forEach(i => done.add(i)); s(5, `The queue holds all of level ${depth}. Save its values as one list: ${list(q)}.`, show(q), [['depth', depth]]);
      const next = []; for (const i of q) { if (tr.nodes[i].l >= 0) next.push(tr.nodes[i].l); if (tr.nodes[i].r >= 0) next.push(tr.nodes[i].r); }
      const right = list(next), wrong = [...new Set([list(next.slice().reverse()), list(q.concat(next)), list(q), '[]'])].filter(x => x !== right).slice(0, 2);
      s(7, next.length ? `Collect the children of ${list(q)}, parent by parent: ${right}. They are exactly level ${depth + 1}.` : `No node on level ${depth} has a child. The next level is empty, so the loop stops.`, show(q, next), [['depth', depth], ['next', right]], next.length ? { ask: { q: `Level ${depth} is ${list(q)}. Which nodes will the queue hold in the next round?`, right, wrong } } : {}); q = next; depth++; }
    s(10, `Return the ${out.length} level${out.length === 1 ? '' : 's'}. Each node was in the queue once, so the work is O(n).`, show([]), [['levels', out.length]], { end: true }); F.res = out; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.levelOrder(toObj(buildTree(d.lv)))) });
ALG.push({ id: 'diam', topic: 'tree', name: 'Diameter: return one thing, update another', lc: 543,
  code: ['function diameterOfBinaryTree(root) {', '  let best = 0;', '  const height = n => {', '    if (!n) return 0;', '    const L = height(n.left), R = height(n.right);', '    best = Math.max(best, L + R);     // path through n uses both sides', '    return 1 + Math.max(L, R);        // a parent can extend only one side', '  };', '  height(root);', '  return best;', '}'],
  presets: [{ lv: [1, 2, 3, 4, 5] }, { lv: [1, 2, null, 3, 4, 5, null, null, 6, 7] }, { lv: [1, null, 2, null, 3] }], gen: () => ({ lv: randLevel(10, 1, 9) }),
  run(d) { const tr = buildTree(d.lv), F = [], s = rec(F), H = {}; let best = 0, bestAt = -1;
    const show = cur => [TR('tree (label = height returned)', tr, i => i === cur ? 'on' : i === bestAt ? 'hit' : H[i] !== undefined ? 'pre' : '', i => H[i] !== undefined ? `h=${H[i]}` : '')];
    s(2, 'height(n) will return the number of levels from n down. On the way, every node also tests the longest path that bends there: left height + right height.', show(-1), [['best', 0]]);
    const h = i => { if (i < 0) return 0; const v = tr.nodes[i].v, leaf = tr.nodes[i].l < 0 && tr.nodes[i].r < 0;
      s(4, `Visit node ${v}. ${leaf ? 'It has no children, so both sides have height 0.' : 'Its two sides must report their heights first.'}`, show(i), [['best', best]]); const l = h(tr.nodes[i].l), r = h(tr.nodes[i].r), old = best;
      if (l + r > best) { best = l + r; bestAt = i; }
      const wrong = [...new Set([l + r + 1, old, Math.max(l, r), best + 2])].filter(x => x !== best).slice(0, 2).map(String);
      s(6, `Node ${v} has left height ${l} and right height ${r}. The path that bends here has ${l} + ${r} = ${l + r} edge${l + r === 1 ? '' : 's'}. ${best > old ? `That beats ${old}, so best = ${best}.` : `best stays ${best}.`}`, show(i), [['L', l], ['R', r], ['best', best]], leaf ? {} : { ask: { q: `Node ${v} has left height ${l} and right height ${r}. best is ${old}. What is best after the update?`, right: String(best), wrong } });
      H[i] = 1 + Math.max(l, r);
      s(7, `Node ${v} returns 1 + max(${l}, ${r}) = ${H[i]}. ${i === tr.root ? 'It has no parent, so nobody uses this height. The answer is in best.' : 'A path through its parent can use only one side, so the larger height counts.'}`, show(i), [['L', l], ['R', r], ['best', best]]); return H[i]; };
    h(tr.root); s(10, `Return best = ${best}. The longest path has ${best} edge${best === 1 ? '' : 's'}. Each node was visited once, so the work is O(n).`, show(-1), [['best', best]], { end: true }); F.res = best; return F; },
  check: (d, F, T) => F.res === T.diameter(toObj(buildTree(d.lv))) });
ALG.push({ id: 'isbst', topic: 'tree', name: 'Validate a BST with bounds', lc: 98,
  code: ['function isValidBST(n, lo = -Infinity, hi = Infinity) {', '  if (!n) return true;', '  if (n.val <= lo || n.val >= hi) return false;', '  return isValidBST(n.left, lo, n.val)    // left: below n.val', '      && isValidBST(n.right, n.val, hi);  // right: above n.val', '}'],
  presets: [{ lv: [5, 3, 8, 1, 4, 7, 9] }, { lv: [5, 1, 4, null, null, 3, 6] }, { lv: [10, 5, 15, null, null, 6, 20] }], gen: () => ({ lv: bstLevel() }),
  run(d) { const tr = buildTree(d.lv), F = [], s = rec(F), B2 = {}; let bad = -1;
    const fmt = x => x === Infinity ? '∞' : x === -Infinity ? '−∞' : x;
    const show = cur => [TR('tree (label = allowed range)', tr, i => i === bad ? 'bad' : i === cur ? 'on' : B2[i] ? 'pre' : '', i => B2[i] ? `(${fmt(B2[i][0])}, ${fmt(B2[i][1])})` : '')];
    s(1, 'Every node must lie strictly inside a range set by all the nodes above it, not only by its parent.', show(-1), []);
    const go = (i, lo, hi, par, left) => { if (i < 0) return true; B2[i] = [lo, hi]; const v = tr.nodes[i].v, ok = v > lo && v < hi;
      const ask = { q: `Node ${v}, allowed range (${fmt(lo)}, ${fmt(hi)}). Valid?`, opts: ['Yes, inside the range', 'No, outside the range'], ans: ok ? 0 : 1 };
      if (!ok) { bad = i; s(3, `${v} is outside (${fmt(lo)}, ${fmt(hi)}), so this is not a valid search tree. ${(left ? v < par : v > par) ? `Compared only with its parent ${par}, it would look right.` : `Even its parent ${par} shows the mistake.`}`, show(i), [['val', v], ['lo', fmt(lo)], ['hi', fmt(hi)]], { ask }); return false; }
      s(3, `${v} is inside (${fmt(lo)}, ${fmt(hi)}). ${tr.nodes[i].l < 0 && tr.nodes[i].r < 0 ? 'It has no children, so nothing below it must be checked.' : `Everything on its left must be below ${v}, and everything on its right above ${v}.`}`, show(i), [['val', v], ['lo', fmt(lo)], ['hi', fmt(hi)]], i === tr.root ? {} : { ask });
      return go(tr.nodes[i].l, lo, v, v, true) && go(tr.nodes[i].r, v, hi, v, false); };
    const res = go(tr.root, -Infinity, Infinity); s(5, res ? 'Every node is inside its range, so this is a valid search tree. Each node was checked once: O(n).' : `Node ${tr.nodes[bad].v} broke its range, so the answer is false. Nodes that were not visited yet are not checked.`, show(-1), [['valid', res]], { end: true }); F.res = res; return F; },
  check: (d, F, T) => F.res === T.isBST(toObj(buildTree(d.lv))) });
// heap
ALG.push({ id: 'heapk', topic: 'heap', name: 'K-th largest with a size-k min-heap', lc: 703,
  code: ['function kthLargest(nums, k) {', '  const h = new MinHeap();', '  for (const x of nums) {', '    h.push(x);                // sift up', '    if (h.size > k) h.pop();  // drop the smallest: it cannot be in the top k', '  }', '  return h.peek();', '}'],
  presets: [{ a: [3, 2, 1, 5, 6, 4], k: 2 }, { a: [7, 10, 4, 3, 20, 15], k: 3 }], gen: () => { const a = R(8, 1, 30); return { a, k: 1 + Math.floor(Math.random() * 4) }; },
  run(d) { const h = [], F = [], s = rec(F); let seen = 0;
    const tr = () => { const nodes = h.map((v, i) => ({ v, l: 2 * i + 1 < h.length ? 2 * i + 1 : -1, r: 2 * i + 2 < h.length ? 2 * i + 2 : -1 })); let k = 0; const lay = (x, dep) => { if (x < 0) return; lay(nodes[x].l, dep + 1); nodes[x].x = k++; nodes[x].y = dep; lay(nodes[x].r, dep + 1); }; if (nodes.length) lay(0, 0); return { nodes, root: nodes.length ? 0 : -1 }; };
    const show = (hl) => [A('stream', d.a, { cls: i => i < seen ? 'pre' : '', ptrs: seen < d.a.length ? [{ n: 'next', i: seen, c: 'p1' }] : [] }), TR('min-heap as a tree', tr(), i => hl && hl.includes(i) ? 'on' : i === 0 ? 'hit' : ''), A('the same heap as an array (parent of i is (i − 1) >> 1)', h, { cls: i => hl && hl.includes(i) ? 'on' : '' })];
    s(2, `Keep the k = ${d.k} largest values seen so far in a min-heap. Its root is the smallest of them: the k-th largest.`, show(), []);
    for (const x of d.a) { seen++; h.push(x); let i = h.length - 1; s(4, `Push ${x} at the end.`, show([i]), [['size', h.length]]);
      while (i > 0) { const p = (i - 1) >> 1; if (h[p] <= h[i]) break; [h[p], h[i]] = [h[i], h[p]]; s(4, `${h[p]} < its parent: swap up.`, show([p, i]), [['size', h.length]]); i = p; }
      if (h.length > d.k) { const top = h[0]; h[0] = h[h.length - 1]; h.pop(); s(5, `Size ${h.length + 1} > k: pop the root ${top}, the smallest, which cannot be in the top k. Move the last value to the root.`, show([0]), [['size', h.length]]);
        let j = 0; for (;;) { const l = 2 * j + 1, r = l + 1; let m = j; if (l < h.length && h[l] < h[m]) m = l; if (r < h.length && h[r] < h[m]) m = r; if (m === j) break; [h[j], h[m]] = [h[m], h[j]]; s(5, 'Sift down: swap with the smaller child.', show([j, m]), [['size', h.length]]); j = m; } } }
    s(7, `The root ${h[0]} is the ${d.k}-th largest. O(n log k).`, show([0]), [['answer', h[0]]], { end: true }); F.res = h[0]; return F; },
  check: (d, F, T) => F.res === T.kthLargest(d.a, d.k) });
// graphs
const GR = (label, nodes, edges) => ({ t: 'graph', label, nodes, edges });
const circ = n => Array.from({ length: n }, (_, i) => ({ x: 0.5 + 0.38 * Math.cos(2 * Math.PI * i / n - Math.PI / 2), y: 0.5 + 0.38 * Math.sin(2 * Math.PI * i / n - Math.PI / 2) }));
ALG.push({ id: 'islands', topic: 'graph', name: 'Number of islands (DFS on a grid)', lc: 200,
  code: ['function numIslands(g) {', '  let count = 0;', '  for (let i = 0; i < g.length; i++) for (let j = 0; j < g[0].length; j++) {', '    if (g[i][j] !== "1" || seen[i][j]) continue;', '    count++;                                  // a new island', '    const st = [[i, j]]; seen[i][j] = true;    // mark on push', '    while (st.length) {', '      const [x, y] = st.pop();', '      for (const [a, b] of neighbours(x, y))', '        if (g[a][b] === "1" && !seen[a][b]) { seen[a][b] = true; st.push([a, b]); }', '    }', '  }', '  return count;', '}'],
  presets: [{ g: ['11000', '11000', '00100', '00011'] }, { g: ['11110', '11010', '11000', '00001'] }, { g: ['101', '010', '101'] }], gen: () => ({ g: Array.from({ length: 4 }, () => Array.from({ length: 6 }, () => Math.random() < 0.45 ? '1' : '0').join('')) }),
  run(d) { const g = d.g.map(r => r.split('')), Rn = g.length, Cn = g[0].length, F = [], s = rec(F), id = g.map(r => r.map(() => 0)), at = p => `(${p[0]}, ${p[1]})`; let count = 0;
    const show = (cur, st) => [G('grid (land 1, water 0; colour = island)', g.map((row, i) => row.map((v, j) => ({ v, c: cur && cur[0] === i && cur[1] === j ? 'on' : id[i][j] ? `isl${(id[i][j] - 1) % 6}` : v === '1' ? '' : 'water' })))), L('stack', (st || []).map(([a, b]) => `(${a},${b})`), 'stack')];
    const vars = st => [['islands', count], ['on the stack', (st || []).length]];
    s(2, 'Scan the grid row by row. Land that no earlier search has marked must belong to an island that is not counted yet.', show(), vars());
    for (let i = 0; i < Rn; i++) for (let j = 0; j < Cn; j++) { if (g[i][j] !== '1') continue;
      const q = `The scan meets land at (${i}, ${j}). Does it start a new search here?`, yes = 'Yes: this cell is not marked', no = 'No: this cell is already marked';
      if (id[i][j]) { s(4, `The scan meets land at (${i}, ${j}), but it is already marked as part of island ${id[i][j]}. Skip it, so no island is counted twice.`, show([i, j]), vars(), { ask: { q, right: no, wrong: [yes] } }); continue; }
      const ask = count ? { ask: { q, right: yes, wrong: [no] } } : {}; count++; id[i][j] = count; const st = [[i, j]];
      s(6, `(${i}, ${j}) is land without a mark, so no search has reached it. It belongs to a new island: count = ${count}. Mark it and push it.`, show([i, j], st), vars(st), ask);
      while (st.length) { const [x, y] = st.pop(), fresh = []; for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (a >= 0 && b >= 0 && a < Rn && b < Cn && g[a][b] === '1' && !id[a][b]) { id[a][b] = count; st.push([a, b]); fresh.push([a, b]); }
        s(10, `Pop (${x}, ${y}). ${fresh.length ? `New land next to it: ${fresh.map(at).join(', ')}. Mark and push.` : 'It has no unmarked land next to it, so nothing is pushed.'}${st.length ? '' : ` The stack is empty: island ${count} is fully marked.`}`, show([x, y], st), vars(st)); } }
    s(13, `The scan is over. It started ${count} search${count === 1 ? '' : 'es'}, one for each island, so return ${count}.`, show(), vars(), { end: true }); F.res = count; return F; },
  check: (d, F, T) => F.res === T.numIslands(d.g.map(r => r.split(''))) });
ALG.push({ id: 'rot', topic: 'graph', name: 'Multi-source BFS: rotting oranges', lc: 994,
  code: ['function orangesRotting(g) {', '  let q = all rotten cells, fresh = count of fresh, minutes = 0;', '  while (q.length && fresh) {', '    const next = [];', '    for (const [x, y] of q)', '      for (const [a, b] of neighbours(x, y))', '        if (g[a][b] === 1) { g[a][b] = 2; fresh--; next.push([a, b]); }', '    q = next; minutes++;', '  }', '  return fresh ? -1 : minutes;', '}'],
  presets: [{ g: [[2, 1, 1], [1, 1, 0], [0, 1, 1]] }, { g: [[2, 1, 1], [0, 1, 1], [1, 0, 1]] }, { g: [[2, 1, 0, 2], [1, 0, 1, 1], [1, 1, 0, 1]] }], gen: () => ({ g: Array.from({ length: 4 }, () => Array.from({ length: 5 }, () => pickW())) }),
  run(d) { const g = d.g.map(r => r.slice()), Rn = g.length, Cn = g[0].length, F = [], s = rec(F), t = g.map(r => r.map(v => v === 2 ? 0 : -1)); let q = [], next = [], fresh = 0, minutes = 0;
    g.forEach((r, i) => r.forEach((v, j) => { if (v === 2) q.push([i, j]); if (v === 1) fresh++; }));
    const list = xs => xs.map(([a, b]) => `(${a}, ${b})`).join(', '), many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
    const show = cur => [G('grid (number = minute it rotted, • = fresh)', g.map((row, i) => row.map((v, j) => ({ v: v === 0 ? '' : t[i][j] >= 0 ? t[i][j] : '•', c: v === 0 ? 'water' : cur && cur[0] === i && cur[1] === j ? 'on' : v === 2 ? (next.some(([a, b]) => a === i && b === j) ? 'r2' : 'bad') : '' })))), L('q: these spread in the current minute', q.map(p => list([p])), 'queue'), L('next: these spread one minute later', next.map(p => list([p])), 'queue')];
    const vars = () => [['minutes', minutes], ['fresh', fresh]];
    s(2, q.length ? `Rotten at the start: ${list(q)}. ${q.length === 1 ? 'It goes into q' : 'All of them go into q together, because they spread at the same time'}. Fresh oranges: ${fresh}.` : `No orange is rotten at the start, so q is empty. Fresh oranges: ${fresh}.`, show(), vars());
    while (q.length && fresh) { next = [];
      for (const [x, y] of q) { const hit = []; for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (a >= 0 && b >= 0 && a < Rn && b < Cn && g[a][b] === 1) { g[a][b] = 2; fresh--; t[a][b] = minutes + 1; next.push([a, b]); hit.push([a, b]); }
        s(7, `Minute ${minutes + 1}: ${hit.length ? `(${x}, ${y}) rots ${list(hit)}. ${hit.length === 1 ? 'It goes' : 'They go'} into next. Fresh left: ${fresh}.` : `(${x}, ${y}) has no fresh neighbour, so it changes nothing.`}`, show([x, y]), vars()); }
      const now = next; q = next; next = []; minutes++;
      s(8, now.length ? `Minute ${minutes} is over. The ${many(now.length, 'orange')} that rotted in it become${now.length === 1 ? 's' : ''} the new q. Fresh left: ${fresh}.` : `Minute ${minutes} is over and nothing rotted in it, so the new q is empty. Fresh left: ${fresh}.`, show(), vars(), now.length && fresh ? { ask: { q: `${list(now)} rotted in minute ${minutes}. When can ${now.length === 1 ? 'it' : 'they'} rot a neighbour?`, right: `Only in minute ${minutes + 1}`, wrong: [`Still in minute ${minutes}`] } } : {}); }
    const res = fresh ? -1 : minutes; s(10, fresh ? `q is empty, but ${many(fresh, 'orange')} ${fresh === 1 ? 'is' : 'are'} still fresh. No rotten orange can ever reach ${fresh === 1 ? 'it' : 'them'}, so return −1.` : minutes ? `After minute ${minutes} no orange is fresh. The last one to rot was ${many(minutes, 'step')} away from the nearest orange that was rotten at the start. Return ${minutes}.` : 'There was no fresh orange at the start, so return 0.', show(), [['answer', res]], Object.assign({ end: true }, fresh ? { ask: { q: `q is empty, and oranges are still fresh: ${fresh}. What is returned?`, right: '−1: they can never rot', wrong: [`The minutes so far: ${minutes}`] } } : {})); F.res = res; return F; },
  check: (d, F) => { const g = d.g.map(r => r.slice()); const R2 = g.length, C2 = g[0].length; const dist = g.map(r => r.map(() => Infinity)); const q = []; g.forEach((r, i) => r.forEach((v, j) => { if (v === 2) { dist[i][j] = 0; q.push([i, j]); } })); let h = 0; while (h < q.length) { const [x, y] = q[h++]; for (const [a, b] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (a >= 0 && b >= 0 && a < R2 && b < C2 && g[a][b] === 1 && dist[a][b] === Infinity) { dist[a][b] = dist[x][y] + 1; q.push([a, b]); } } let m = 0, bad = false; g.forEach((r, i) => r.forEach((v, j) => { if (v === 1) { if (dist[i][j] === Infinity) bad = true; else m = Math.max(m, dist[i][j]); } })); return F.res === (bad ? -1 : m); } });
function pickW() { const r = Math.random(); return r < 0.15 ? 2 : r < 0.75 ? 1 : 0; }
ALG.push({ id: 'kahn', topic: 'graph', name: 'Topological sort (Kahn’s algorithm)', lc: 210,
  code: ['function findOrder(n, prerequisites) {', '  build adj and indegree;           // [a, b] means b → a', '  const q = nodes with indegree 0, order = [];', '  while (q.length) {', '    const u = q.shift(); order.push(u);', '    for (const v of adj[u])', '      if (--indeg[v] === 0) q.push(v);   // all prerequisites of v are done', '  }', '  return order.length === n ? order : [];  // leftovers mean a cycle', '}'],
  presets: [{ n: 6, pre: [[1, 0], [2, 0], [3, 1], [3, 2], [4, 3], [5, 3]] }, { n: 4, pre: [[1, 0], [2, 1], [0, 2], [3, 0]] }, { n: 5, pre: [[1, 0], [2, 1], [1, 2], [3, 2]] }], gen: () => { const n = 6, pre = []; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b && Math.random() < (b < a ? 0.3 : 0.04)) pre.push([a, b]); return { n, pre }; },
  run(d) { const n = d.n, adj = Array.from({ length: n }, () => []), indeg = new Array(n).fill(0); for (const [a, b] of d.pre) { adj[b].push(a); indeg[a]++; } const pos = circ(n), F = [], s = rec(F), order = [], q = []; for (let i = 0; i < n; i++) if (!indeg[i]) q.push(i); let h = 0;
    const show = (u, hot) => [GR('dependency graph (label = prerequisites still missing)', pos.map((p, i) => ({ id: i, v: i, x: p.x, y: p.y, c: i === u ? 'on' : order.includes(i) ? 'pre' : indeg[i] === 0 ? 'sel' : '', lab: order.includes(i) ? 'done' : `in=${indeg[i]}` })), d.pre.map(([a, b]) => ({ a: b, b: a, dir: true, c: hot && hot.includes(a) && b === u ? 'on' : order.includes(b) ? 'pre' : '' }))), L('queue (in-degree 0)', q.slice(h), 'queue'), L('order', order)];
    const vars = u => (u < 0 ? [] : [['u', u]]).concat([['in queue', q.length - h], ['placed', order.length]]);
    s(3, `An edge b → a means b must come before a. ${q.length ? `In-degree 0 means nothing is missing: ${q.join(', ')}. ${q.length === 1 ? 'It starts' : 'They start'} the queue.` : 'Every course still misses a prerequisite, so the queue starts empty.'}`, show(-1), vars(-1));
    while (h < q.length) { const u = q[h++]; order.push(u); s(5, `Take course ${u} from the queue. All its prerequisites stand before it, so it can be placed now: number ${order.length} in the order.`, show(u), vars(u));
      const hot = [], said = []; let ask = {}; for (const v of adj[u]) { const was = indeg[v]--; hot.push(v); if (indeg[v] === 0) q.push(v); said.push(indeg[v] ? `Course ${v} still misses ${indeg[v]}, so it waits` : `Course ${v} misses nothing now and joins the queue`);
        if (!ask.ask) { const go = 'It joins the queue', stay = 'It keeps waiting'; ask = { ask: { q: `Course ${u} is placed. Course ${v} was missing ${was} prerequisite${was === 1 ? '' : 's'}, and ${u} is one of them. What happens to ${v}?`, right: indeg[v] ? stay : go, wrong: [indeg[v] ? go : stay] } }; } }
      s(7, said.length ? `Course ${u} is placed, so its edges are used up. ${said.join('. ')}.` : `No course waits for ${u}, so no in-degree changes.`, show(u, hot), vars(u), ask); }
    const ok = order.length === n; s(9, ok ? `All ${n} courses are placed: [${order.join(', ')}]. Every edge points from an earlier course to a later one.` : `The queue is empty, but only ${order.length} of ${n} courses ${order.length === 1 ? 'is' : 'are'} placed. The others are on a cycle or wait for one, so no order exists. Return an empty list.`, show(-1), [['placed', order.length], ['valid', ok]], Object.assign({ end: true }, ok ? {} : { ask: { q: `The queue is empty and ${order.length} of ${n} courses are placed. What is returned?`, right: 'An empty list: the rest can never be free', wrong: ['The courses placed so far', 'The placed courses, then the rest in any order'] } })); F.res = ok ? order : []; return F; },
  check: (d, F, T) => (F.res.length === 0) === (T.topoOrder(d.n, d.pre).length === 0) && (F.res.length === 0 || (() => { const p = new Map(F.res.map((v, i) => [v, i])); return d.pre.every(([a, b]) => p.get(b) < p.get(a)); })()) });
ALG.push({ id: 'dijk', topic: 'graph', name: 'Dijkstra’s shortest paths', lc: 743,
  code: ['function dijkstra(n, edges, src) {', '  const dist = new Array(n).fill(Infinity); dist[src] = 0;', '  const h = new MinHeap(); h.push([0, src]);', '  while (h.size) {', '    const [du, u] = h.pop();', '    if (du > dist[u]) continue;                  // stale entry', '    for (const [v, w] of adj[u])', '      if (du + w < dist[v]) { dist[v] = du + w; h.push([dist[v], v]); }', '  }', '  return dist;', '}'],
  presets: [{ n: 6, e: [[0, 1, 7], [0, 2, 9], [0, 5, 14], [1, 2, 10], [1, 3, 15], [2, 3, 11], [2, 5, 2], [3, 4, 6], [4, 5, 9]] }, { n: 5, e: [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5], [3, 4, 3]] }], gen: () => { const n = 6, e = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.random() < 0.4) e.push([i, j, R(1, 1, 9)[0]]); return { n, e }; },
  run(d) { const n = d.n, adj = Array.from({ length: n }, () => []); for (const [u, v, w] of d.e) { adj[u].push([v, w]); adj[v].push([u, w]); } const pos = circ(n), dist = new Array(n).fill(Infinity), done = new Set(), F = [], s = rec(F); dist[0] = 0; let H = [[0, 0]];
    const fmt = x => x === Infinity ? '∞' : x;
    const show = (u, ev) => [GR('weighted graph (label = best known distance)', pos.map((p, i) => ({ id: i, v: i, x: p.x, y: p.y, c: i === u ? 'on' : done.has(i) ? 'pre' : dist[i] < Infinity ? 'sel' : '', lab: `d=${fmt(dist[i])}` })), d.e.map(([a, b, w]) => ({ a, b, w, c: ev && ((ev[0] === a && ev[1] === b) || (ev[0] === b && ev[1] === a)) ? 'on' : '' }))), L('min-heap (distance, node)', H.slice().sort((x, y) => x[0] - y[0]).map(([a, b]) => `(${a}, ${b})`))];
    s(2, 'Always settle the closest node not yet settled. With non-negative weights, its distance can never improve later.', show(-1), []);
    while (H.length) { H.sort((x, y) => x[0] - y[0]); const [du, u] = H.shift();
      if (du > dist[u]) { s(6, `(${du}, ${u}) is stale: a shorter distance ${dist[u]} was already found. Skip.`, show(u), [['u', u]]); continue; }
      done.add(u); s(5, `Settle node ${u} at distance ${du}.`, show(u), [['u', u], ['dist', du]]);
      for (const [v, w] of adj[u]) { const better = du + w < dist[v]; if (better) { dist[v] = du + w; H.push([dist[v], v]); }
        s(8, better ? `Relax ${u} → ${v}: ${du} + ${w} = ${du + w} beats the old distance. Update and push.` : `${u} → ${v}: ${du} + ${w} = ${du + w} is no better than ${fmt(dist[v])}.`, show(u, [u, v]), [['u', u], ['v', v]]); } }
    s(10, `Shortest distances from 0: [${dist.map(fmt).join(', ')}]. O((V + E) log V) with a heap.`, show(-1), [], { end: true }); F.res = dist; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.dijkstra(d.n, d.e.flatMap(([u, v, w]) => [[u, v, w], [v, u, w]]), 0)) });
ALG.push({ id: 'dsu', topic: 'graph', name: 'Union-Find: redundant connection', lc: 684,
  code: ['function findRedundantConnection(edges) {', '  const parent = [...Array(edges.length + 1).keys()];', '  const find = x => parent[x] === x ? x : (parent[x] = find(parent[x]));  // path compression', '  for (const [a, b] of edges) {', '    const ra = find(a), rb = find(b);', '    if (ra === rb) return [a, b];   // already connected: this edge closes a cycle', '    parent[ra] = rb;                // union', '  }', '}'],
  presets: [{ e: [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]] }, { e: [[1, 2], [1, 3], [2, 3]] }, { e: [[1, 2], [3, 4], [2, 4], [4, 5], [1, 3]] }], gen: () => { const n = 6, e = []; for (let i = 2; i <= n; i++) e.push([1 + Math.floor(Math.random() * (i - 1)), i]); let a, b; do { a = R(1, 1, n)[0]; b = R(1, 1, n)[0]; } while (a === b || e.some(x => (x[0] === a && x[1] === b) || (x[0] === b && x[1] === a))); e.splice(Math.floor(Math.random() * (e.length + 1)), 0, [Math.min(a, b), Math.max(a, b)]); return { e }; },
  run(d) { const n = Math.max(...d.e.flat()), par = Array.from({ length: n + 1 }, (_, i) => i), F = [], s = rec(F), pos = circ(n), used = [];
    const root = x => { while (par[x] !== x) x = par[x]; return x; }, find = x => par[x] === x ? x : (par[x] = find(par[x])), way = x => { const p = [x]; while (par[x] !== x) p.push(x = par[x]); return p; };
    const show = (ev, bad) => [GR('graph (edges added so far; label = leader of the group)', pos.map((p, i) => ({ id: i + 1, v: i + 1, x: p.x, y: p.y, c: ev && ev.includes(i + 1) ? (bad ? 'bad' : 'on') : '', lab: `leader ${root(i + 1)}` })), used.map(([a, b]) => ({ a, b, c: '' })).concat(ev ? [{ a: ev[0], b: ev[1], c: bad ? 'bad' : 'on' }] : [])), A('parent (index = node; place 0 is not used)', ['–'].concat(par.slice(1)), { cls: i => i === 0 ? 'out' : par[i] === i ? 'hit' : '' })];
    s(2, 'Every node starts as the leader of its own group. An edge between two groups is needed; an edge inside one group closes a cycle.', show(), [['nodes', n]]);
    for (const [a, b] of d.e) { const wa = way(a), wb = way(b), ra = find(a), rb = find(b), vars = [['edge', `${a}–${b}`], ['ra', ra], ['rb', rb]];
      const tell = (x, w) => w.length === 1 ? `${x} leads itself` : `${w.join(' → ')}, so ${x} has leader ${w[w.length - 1]}`;
      s(5, `Edge ${a}–${b}. Follow the parents: ${tell(a, wa)}; ${tell(b, wb)}.${wa.length > 2 || wb.length > 2 ? ' find also points the nodes on the way straight at the leader.' : ''}`, show([a, b]), vars);
      const ask = { q: `Edge ${a}–${b}: the leaders are ${ra} and ${rb}. What happens?`, right: ra === rb ? 'Return this edge' : 'Join the two groups', wrong: [ra === rb ? 'Join the two groups' : 'Return this edge'] };
      used.push([a, b]);
      if (ra === rb) { used.pop(); s(6, `Both ends have leader ${ra}, so earlier edges already join ${a} and ${b}. This edge closes the cycle: return [${a}, ${b}].`, show([a, b], true), vars, { ask, end: true }); F.res = [a, b]; return F; }
      par[ra] = rb; s(7, `Leaders ${ra} and ${rb} differ, so this edge is needed. Join the groups: parent[${ra}] = ${rb}.`, show([a, b]), vars, { ask }); }
    s(4, 'No edge closed a cycle.', show(), [], { end: true }); F.res = null; return F; },
  check: (d, F, T) => { const n = Math.max(...d.e.flat()); const ds = new T.DSU(n + 1); let r = null; for (const [a, b] of d.e) if (!ds.union(a, b)) { r = [a, b]; break; } return JSON.stringify(F.res) === JSON.stringify(r); } });


// greedy
ALG.push({ id: 'jump', topic: 'greedy', name: 'Jump game: furthest reach', lc: 55,
  code: ['function canJump(a) {', '  let reach = 0;', '  for (let i = 0; i < a.length; i++) {', '    if (i > reach) return false;          // stuck: i cannot be reached', '    reach = Math.max(reach, i + a[i]);', '  }', '  return true;', '}'],
  presets: [{ a: [2, 0, 3, 0, 1, 0] }, { a: [2, 1, 0, 3, 1] }, { a: [0] }], gen: () => ({ a: R(7, 0, 3) }),
  run(d) { const a = d.a, F = [], s = rec(F); let reach = 0;
    const show = i => [A('a (longest jump from each index)', a, { cls: x => x === i ? 'on' : x <= reach ? 'sel' : 'out', ptrs: [{ n: 'i', i: Math.max(0, Math.min(i, a.length - 1)), c: 'p1' }, { n: 'reach', i: Math.min(reach, a.length - 1), c: 'p2' }] })];
    s(2, 'reach is the furthest index you can get to so far. You start on index 0, so reach is 0.', show(0), [['reach', 0]]);
    for (let i = 0; i < a.length; i++) { const ask = { q: `Index ${i}, reach ${reach}. Can you stand on index ${i}?`, opts: ['Yes: update reach', 'No: return false'], ans: i > reach ? 1 : 0 };
      if (i > reach) { s(4, `Index ${i} is beyond reach ${reach}. No jump from an earlier index lands here or further, so return false.`, show(i), [['i', i], ['reach', reach]], { ask, end: true }); F.res = false; return F; }
      const old = reach, to = i + a[i]; reach = Math.max(reach, to);
      s(5, `You can stand on index ${i}. ${a[i] ? `Its longest jump ${to < a.length ? `lands on ${to}` : `goes past the end, to ${to}`}` : "It holds 0, so no jump starts here"}. ${reach > old ? `That is further than ${old}: reach = ${reach}` : `reach stays ${reach}`}.`, show(i), [['i', i], ['a[i]', a[i]], ['reach', reach]], i ? { ask } : {}); }
    s(7, 'No index was beyond reach, and that includes the last one. Return true.', show(a.length - 1), [['reach', reach]], { end: true }); F.res = true; return F; },
  check: (d, F, T) => F.res === T.jumpGame(d.a) });
ALG.push({ id: 'gas', topic: 'greedy', name: 'Gas station: reset on failure', lc: 134,
  code: ['function canCompleteCircuit(gas, cost) {', '  let total = 0, tank = 0, start = 0;', '  for (let i = 0; i < gas.length; i++) {', '    const d = gas[i] - cost[i];', '    total += d; tank += d;', '    if (tank < 0) { start = i + 1; tank = 0; }   // no start in [start, i] works', '  }', '  return total < 0 ? -1 : start;', '}'],
  presets: [{ g: [4, 2, 1, 6, 1, 5], c: [2, 3, 4, 2, 3, 4] }, { g: [3, 1, 2], c: [2, 3, 3] }, { g: [4], c: [4] }],
  // The problem promises at most one answer, so inputs with two working starts are thrown away.
  gen: () => { for (;;) { const g = R(6, 0, 6), c = R(6, 0, 6); const works = g.filter((_, st) => { let t = 0; return g.every((_, k) => (t += g[(st + k) % 6] - c[(st + k) % 6]) >= 0); }); if (works.length < 2) return { g, c }; } },
  run(d) { const n = d.g.length, F = [], s = rec(F); let total = 0, tank = 0, start = 0;
    const show = i => [A('gas', d.g), A('cost', d.c), A('gain = gas − cost', d.g.map((x, k) => x - d.c[k]), { cls: k => k === i ? 'on' : k < start ? 'out' : k < i ? 'sel' : '', ptrs: [{ n: 'start', i: Math.min(start, n - 1), c: 'p1' }].concat(i >= 0 ? [{ n: 'i', i, c: 'p2' }] : []) })];
    const vars = () => [['start', start], ['tank', tank], ['total', total]], m = x => String(x).replace('-', '−');
    s(2, 'Try station 0 as the start, with an empty tank. tank belongs to the current start. total adds up the gains of the whole circle.', show(-1), vars());
    for (let i = 0; i < n; i++) { const dd = d.g[i] - d.c[i], was = tank, fail = tank + dd < 0; total += dd; tank += dd;
      const ask = { q: `Station ${i}: the tank holds ${was} and the gain is ${m(dd)}. What happens?`, right: fail ? 'The tank falls below zero: change the start' : 'The tank stays at zero or more: drive on', wrong: [fail ? 'The tank stays at zero or more: drive on' : 'The tank falls below zero: change the start'] };
      if (fail) { const from = start; start = i + 1; tank = 0;
        s(6, `${m(was)} + (${m(dd)}) is below 0, so the car cannot leave station ${i}. ${from === i ? `Station ${i} cannot be the start` : `A start between ${from} and ${i} is no better: it reaches station ${i} with the same gas or less`}. ${i + 1 < n ? `Try station ${i + 1} with an empty tank` : "No station is left to try"}.`, show(i), vars(), { ask }); }
      else s(5, `Station ${i} gains ${m(dd)}: the tank goes from ${was} to ${tank}. It is not below 0, so start ${start} is still possible.`, show(i), vars(), { ask }); }
    const res = total < 0 ? -1 : start; s(8, total < 0 ? `The total gain is ${m(total)}. The circle costs more gas than it gives, so no start works. Return −1.` : `The total gain is ${total}, not below 0. ${start ? `So the gas left after the drive from station ${start} to the end is enough for the stations before it` : 'And the tank never fell below 0 on the way from station 0'}. Return ${start}.`, show(-1), [['total', total], ['answer', res]], { end: true }); F.res = res; return F; },
  check: (d, F, T) => F.res === T.gasStation(d.g, d.c) });
// dp
ALG.push({ id: 'rob', topic: 'dp', name: 'House robber: take or skip', lc: 198,
  code: ['function rob(nums) {', '  let take = 0, skip = 0;   // best so far if we take / skip the last house', '  for (const x of nums) {', '    [take, skip] = [skip + x, Math.max(take, skip)];', '  }', '  return Math.max(take, skip);', '}'],
  presets: [{ a: [2, 7, 9, 3, 1] }, { a: [9, 1, 1, 9] }, { a: [5] }], gen: () => ({ a: R(7, 1, 9) }),
  run(d) { const a = d.a, F = [], s = rec(F), T1 = [], T2 = []; let take = 0, skip = 0;
    const show = i => [A('houses', a, { cls: k => k === i ? 'on' : k < i ? 'pre' : '' }), G('best total up to house i', [T1, T2].map(r => r.map((v, k) => ({ v, c: k === i ? 'on' : k === i - 1 ? 'sel' : '' }))), { rh: ['take i', 'skip i'], ch: a.map((_, k) => k) })];
    s(2, 'take = best total if we rob the last house seen. skip = best total if we leave it alone. No house is seen yet, so both are 0.', show(-1), [['take', 0], ['skip', 0]]);
    a.forEach((x, i) => { const nt = skip + x, ns = Math.max(take, skip), right = `take ${nt}, skip ${ns}`, wrong = [`take ${Math.max(take, skip) + x}, skip ${ns}`, `take ${nt}, skip ${Math.max(nt, skip)}`, `take ${nt}, skip ${skip}`, `take ${take + x}, skip ${ns}`, `take ${x}, skip ${ns}`].filter((w, k, l) => w !== right && l.indexOf(w) === k).slice(0, 2);
      const note = i ? `House ${i} (${x}). Rob it: house ${i - 1} must be left alone, so take = ${skip} + ${x} = ${nt}. Leave it: keep the better old total, so skip = max(${take}, ${skip}) = ${ns}.` : `House 0 (${x}). Rob it: take = 0 + ${x} = ${nt}. Leave it: skip = 0.`;
      const ask = i && wrong.length ? { ask: { q: `House ${i} has ${x}. Before it, take = ${take} and skip = ${skip}. What are the new values?`, right, wrong } } : {};
      [take, skip] = [nt, ns]; T1.push(take); T2.push(skip); s(4, note, show(i), [['x', x], ['take', take], ['skip', skip]], ask); });
    const res = Math.max(take, skip); s(6, `The last house is robbed (${take}) or left alone (${skip}). The larger total is the answer: ${res}.`, show(-1), [['answer', res]], { end: true }); F.res = res; return F; },
  check: (d, F, T) => F.res === T.houseRobber(d.a) });
ALG.push({ id: 'coin', topic: 'dp', name: 'Coin change: fewest coins', lc: 322,
  code: ['function coinChange(coins, amount) {', '  const dp = new Array(amount + 1).fill(Infinity); dp[0] = 0;', '  for (let s = 1; s <= amount; s++)', '    for (const c of coins)', '      if (c <= s && dp[s - c] + 1 < dp[s]) dp[s] = dp[s - c] + 1;', '  return dp[amount] === Infinity ? -1 : dp[amount];', '}'],
  presets: [{ c: [1, 3, 4], amt: 6 }, { c: [2, 5], amt: 11 }, { c: [2], amt: 3 }], gen: () => ({ c: [...new Set(R(3, 1, 6))], amt: R(1, 3, 13)[0] }),
  run(d) { const amt = d.amt, dp = new Array(amt + 1).fill(Infinity), F = [], s = rec(F); dp[0] = 0; const fmt = x => x === Infinity ? '∞' : x, n = (k, w) => `${k} ${w}${k === 1 ? '' : 's'}`;
    const show = (cur, from, c) => [A('coins', d.c, { cls: i => d.c[i] === c ? 'on' : '' }), A('dp[s] = fewest coins for amount s', dp.map(fmt), { cls: i => i === cur ? 'on' : i === from ? 'sel' : i < cur ? 'pre' : '', ptrs: from === undefined ? [] : [{ n: 's', i: cur, c: 'p1' }, { n: 's−c', i: from, c: 'p2' }] })];
    s(2, 'dp[s] is the fewest coins that make amount s. Amount 0 needs 0 coins. ∞ means "no way found yet".', show(0), [['amount', amt]]);
    for (let x = 1; x <= amt; x++) { const fit = d.c.filter(c => c <= x);
      if (!fit.length) s(5, `Amount ${x}: every coin is too large, so dp[${x}] stays ∞.`, show(x), [['s', x], ['dp[s]', '∞']]);
      fit.forEach((c, k) => { const from = dp[x - c], cand = from + 1, old = dp[x], better = cand < old; if (better) dp[x] = cand;
        const note = from === Infinity ? `Last coin ${c} leaves ${x - c}, and no coins make ${x - c}. So dp[${x}] stays ${fmt(old)}.` : `Last coin ${c} leaves ${x - c}, which needs ${n(from, 'coin')}. With this coin: ${from} + 1 = ${cand}. ${better ? (old === Infinity ? `First way to make ${x}, so dp[${x}] = ${cand}.` : `Better than ${old}, so dp[${x}] = ${cand}.`) : `Not better than ${old}, so dp[${x}] stays ${old}.`}`;
        const right = String(fmt(dp[x])), wrong = [cand, old, fmt(from), dp[x] + 1, dp[x] + 2].map(v => String(fmt(v))).filter((w, i, l) => w !== right && l.indexOf(w) === i).slice(0, 2);
        s(5, note, show(x, x - c, c), [['s', x], ['c', c], ['dp[s − c]', fmt(from)], ['dp[s]', fmt(dp[x])]], k && k === fit.length - 1 && wrong.length === 2 ? { ask: { q: `dp[${x}] is ${fmt(old)} now. Only one coin is left to try: ${c}, and dp[${x - c}] is ${fmt(from)}. What is dp[${x}] after this step?`, right, wrong } } : {}); }); }
    const res = dp[amt] === Infinity ? -1 : dp[amt]; s(6, res < 0 ? `dp[${amt}] is still ∞: no mix of these coins makes ${amt}. Return −1.` : `dp[${amt}] = ${res}. Every coin was tried as the last coin of every amount, so no mix uses fewer coins.`, show(amt), [['answer', res]], { end: true }); F.res = res; return F; },
  check: (d, F, T) => F.res === T.coinChange(d.c, d.amt) });
ALG.push({ id: 'lcs', topic: 'dp', name: 'Longest common subsequence (2D table)', lc: 1143,
  code: ['function longestCommonSubsequence(s, t) {', '  const dp = (s.length + 1) × (t.length + 1) table of 0;', '  for (let i = 1; i <= s.length; i++)', '    for (let j = 1; j <= t.length; j++)', '      dp[i][j] = s[i - 1] === t[j - 1]', '        ? dp[i - 1][j - 1] + 1                  // match: extend the diagonal', '        : Math.max(dp[i - 1][j], dp[i][j - 1]); // drop a character from one side', '  return dp[s.length][t.length];', '}'],
  presets: [{ s: 'abcde', t: 'ace' }, { s: 'abab', t: 'baba' }, { s: 'abc', t: 'xyz' }], gen: () => ({ s: R(5, 0, 2).map(x => 'abc'[x]).join(''), t: R(6, 0, 2).map(x => 'abc'[x]).join('') }),
  run(d) { const S = d.s, Tt = d.t, m = S.length, n = Tt.length, dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)), F = [], s = rec(F), filled = new Set(['0,0']); let hits = 0;
    for (let i = 0; i <= m; i++) filled.add(`${i},0`); for (let j = 0; j <= n; j++) filled.add(`0,${j}`);
    const show = (ci, cj, src) => [G('dp[i][j] = longest shared subsequence of the first i letters of s (rows) and the first j letters of t (columns)', dp.map((row, i) => row.map((v, j) => ({ v: filled.has(`${i},${j}`) ? v : '', c: i === ci && j === cj ? 'on' : src && src.some(([a, b]) => a === i && b === j) ? 'sel' : '' }))), { rh: ['∅'].concat(S.split('')), ch: ['∅'].concat(Tt.split('')) })];
    s(2, 'Row 0 and column 0 stand for an empty string. It shares nothing with anything, so these cells are 0.', show(), [['s.length', m], ['t.length', n]]);
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) { const a = S[i - 1], b = Tt[j - 1], mt = a === b, up = dp[i - 1][j], left = dp[i][j - 1], diag = dp[i - 1][j - 1]; dp[i][j] = mt ? diag + 1 : Math.max(up, left); filled.add(`${i},${j}`);
      const v = dp[i][j], wrong = [diag, Math.min(up, left), up + left, v + 1, v + 2].filter((w, k, l) => w !== v && l.indexOf(w) === k).slice(0, 2).map(String);
      const ask = mt ? (hits++ ? { ask: { q: `Cell (${i}, ${j}): both prefixes end in '${a}'. Diagonal is ${diag}, above ${up}, left ${left}. What is dp[${i}][${j}]?`, right: String(v), wrong: [String(diag), String(v + 1)] } } : {}) : i > 1 && up !== left ? { ask: { q: `Cell (${i}, ${j}): '${a}' and '${b}' differ. Above is ${up}, left is ${left}. What is dp[${i}][${j}]?`, right: String(v), wrong } } : {};
      s(mt ? 6 : 7, mt ? `Cell (${i}, ${j}): both prefixes end in '${a}', so pair these two letters. The prefixes without them share ${diag}, so dp[${i}][${j}] = ${diag} + 1 = ${v}.` : `Cell (${i}, ${j}): '${a}' and '${b}' differ, so they cannot be a pair. Without this '${a}': ${up} (above). Without this '${b}': ${left} (left). The larger is ${v}.`, show(i, j, mt ? [[i - 1, j - 1]] : [[i - 1, j], [i, j - 1]]), [['i', i], ['j', j], ['dp[i][j]', v]], ask); }
    let w = '', x = m, y = n; while (x && y) { if (S[x - 1] === Tt[y - 1]) { w = S[x - 1] + w; x--; y--; } else if (dp[x - 1][y] >= dp[x][y - 1]) x--; else y--; }
    s(8, w ? `The bottom right cell covers both full strings: ${dp[m][n]}. One longest shared subsequence is "${w}".` : 'The bottom right cell is 0: the two strings share no letter.', show(m, n), [['answer', dp[m][n]]], { end: true }); F.res = dp[m][n]; return F; },
  check: (d, F, T) => F.res === T.lcs(d.s, d.t) });
ALG.push({ id: 'edit', topic: 'dp', name: 'Edit distance (2D table)', lc: 72,
  code: ['function minDistance(s, t) {', '  const dp = Array.from({ length: s.length + 1 }, (_, i) =>            // first row and column:', '    Array.from({ length: t.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));   // delete or insert all', '  for (let i = 1; i <= s.length; i++)', '    for (let j = 1; j <= t.length; j++)', '      dp[i][j] = s[i - 1] === t[j - 1]', '        ? dp[i - 1][j - 1]                      // same character: free', '        : 1 + Math.min(dp[i - 1][j - 1],         // replace', '                       dp[i - 1][j],             // delete', '                       dp[i][j - 1]);            // insert', '  return dp[s.length][t.length];', '}'],
  presets: [{ s: 'horse', t: 'ros' }, { s: 'sea', t: 'eat' }, { s: '', t: 'ab' }], gen: () => ({ s: R(4, 0, 2).map(x => 'abc'[x]).join(''), t: R(5, 0, 2).map(x => 'abc'[x]).join('') }),
  run(d) { const S = d.s, Tt = d.t, m = S.length, n = Tt.length, dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => i === 0 ? j : j === 0 ? i : 0)), F = [], s = rec(F), filled = new Set(); let hits = 0;
    for (let i = 0; i <= m; i++) filled.add(`${i},0`); for (let j = 0; j <= n; j++) filled.add(`0,${j}`);
    const show = (ci, cj, src) => [G('dp[i][j] = fewest edits from the first i letters of s (rows) to the first j letters of t (columns)', dp.map((row, i) => row.map((v, j) => ({ v: filled.has(`${i},${j}`) ? v : '', c: i === ci && j === cj ? 'on' : src && src.some(([a, b]) => a === i && b === j) ? 'sel' : '' }))), { rh: ['∅'].concat(S.split('')), ch: ['∅'].concat(Tt.split('')) })];
    s(2, 'Column 0: turning i letters into nothing takes i deletes. Row 0: turning nothing into j letters takes j inserts.', show(), [['s.length', m], ['t.length', n]]);
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) { const a = S[i - 1], b = Tt[j - 1], mt = a === b, rep = dp[i - 1][j - 1], del = dp[i - 1][j], ins = dp[i][j - 1], low = Math.min(rep, del, ins); dp[i][j] = mt ? rep : 1 + low; filled.add(`${i},${j}`);
      const v = dp[i][j], wrong = [low, 1 + Math.max(rep, del, ins), v + 1, v + 2].filter((w, k, l) => w !== v && l.indexOf(w) === k).slice(0, 2).map(String), move = rep === low ? `replace '${a}' by '${b}'` : del === low ? `delete '${a}'` : `insert '${b}'`;
      const ask = mt ? (hits++ && low === rep ? { ask: { q: `Cell (${i}, ${j}): both prefixes end in '${a}'. What is written?`, right: 'The diagonal cell, unchanged', wrong: ['The diagonal cell plus 1', '1 plus the smallest neighbour'] } } : {}) : i > 1 ? { ask: { q: `Cell (${i}, ${j}): '${a}' and '${b}' differ. Diagonal ${rep}, above ${del}, left ${ins}. What is dp[${i}][${j}]?`, right: String(v), wrong } } : {};
      s(mt ? 6 : 7, mt ? `Cell (${i}, ${j}): both prefixes end in '${a}'. Keeping it costs nothing, so copy the diagonal: ${v}.` : `Cell (${i}, ${j}): '${a}' and '${b}' differ, so one edit is needed here. Cost before that edit: replace ${rep}, delete ${del}, insert ${ins}. Cheapest: ${move}. dp[${i}][${j}] = 1 + ${low} = ${v}.`, show(i, j, mt ? [[i - 1, j - 1]] : [[i - 1, j - 1], [i - 1, j], [i, j - 1]]), [['i', i], ['j', j], ['dp[i][j]', v]], ask); }
    const plan = []; let x = m, y = n; while (x || y) { if (x && y && S[x - 1] === Tt[y - 1]) { x--; y--; } else if (x && y && dp[x][y] === dp[x - 1][y - 1] + 1) { plan.unshift(`replace '${S[x - 1]}' by '${Tt[y - 1]}'`); x--; y--; } else if (x && dp[x][y] === dp[x - 1][y] + 1) { plan.unshift(`delete '${S[x - 1]}'`); x--; } else { plan.unshift(`insert '${Tt[y - 1]}'`); y--; } }
    s(10, plan.length ? `The bottom right cell covers both full words: ${dp[m][n]}. One cheapest plan: ${plan.join(', ')}.` : 'The bottom right cell is 0: the two words are already equal.', show(m, n), [['answer', dp[m][n]]], { end: true }); F.res = dp[m][n]; return F; },
  check: (d, F, T) => F.res === T.editDistance(d.s, d.t) });
// trie
ALG.push({ id: 'trie', topic: 'trie', name: 'Trie: insert and search', lc: 208,
  code: ['class Trie {', '  insert(w) {', '    let n = this.root;', '    for (const c of w) n = n[c] || (n[c] = {});   // create missing children', '    n.end = true;                               // mark a whole word', '  }', '  search(w) { const n = this.walk(w); return !!(n && n.end); }', '  startsWith(p) { return !!this.walk(p); }', '}'],
  presets: [{ words: ['app', 'apple', 'apt', 'bat'], q: ['app', 'ap', 'bad'] }, { words: ['tea', 'ten', 'to', 'inn'], q: ['te', 'ten', 'in'] }, { words: ['apple'], q: ['app', 'apples', 'apple'] }], gen: () => ({ words: Array.from({ length: 4 }, () => R(1 + Math.floor(Math.random() * 3), 0, 2).map(x => 'abc'[x]).join('')), q: Array.from({ length: 3 }, () => R(1 + Math.floor(Math.random() * 3), 0, 2).map(x => 'abc'[x]).join('')) }),
  run(d) { const nodes = [{ ch: '·', kids: {}, end: false }], F = [], s = rec(F), res = [];
    const tr = () => { const nn = nodes.map(x => ({ v: x.ch, kids: Object.values(x.kids) })); let k = 0; const pos = []; const lay = (i, dep) => { const ks = nn[i].kids; if (!ks.length) { pos[i] = { x: k++, y: dep }; return; } ks.forEach(c => lay(c, dep + 1)); pos[i] = { x: (pos[ks[0]].x + pos[ks[ks.length - 1]].x) / 2, y: dep }; }; lay(0, 0); return { nodes: nn.map((x, i) => ({ v: x.v, x: pos[i].x, y: pos[i].y, l: -1, r: -1 })), edges: nn.flatMap((x, i) => x.kids.map(c => [i, c])) }; };
    const show = (path, bad) => { const t = tr(); return [{ t: 'tree', label: 'trie (green = end of a word)', nodes: t.nodes.map((n, i) => ({ id: i, v: n.v, x: n.x, y: n.y, c: path && path.includes(i) ? (bad ? 'bad' : 'on') : nodes[i].end ? 'hit' : '', lab: '' })), edges: t.edges }, L('results', res)]; };
    s(1, 'The trie starts as one empty root. Each step down adds one letter, so the path from the root to a node spells a prefix.', show(), [['nodes', 1]]);
    for (const w of d.words) { let cur = 0; const path = [0], had = nodes.length; for (const c of w) { if (!nodes[cur].kids[c]) { nodes.push({ ch: c, kids: {}, end: false }); nodes[cur].kids[c] = nodes.length - 1; } cur = nodes[cur].kids[c]; path.push(cur); }
      nodes[cur].end = true; const fresh = nodes.length - had, old = w.slice(0, w.length - fresh);
      s(5, `insert("${w}"): ${!old ? 'no stored word starts with this letter, so every letter gets a new node' : fresh ? `"${old}" is already in the trie, so only ${fresh} new node${fresh > 1 ? 's are' : ' is'} needed` : 'all its nodes exist already'}. Mark the last node as the end of a word.`, show(path), [['word', w], ['new nodes', fresh], ['nodes', nodes.length]], old && fresh ? { ask: { q: `insert("${w}"): the path for "${old}" is already in the trie. How many new nodes are made?`, right: `${fresh}, for the rest of the word`, wrong: [`${w.length}, one for each letter`, `${w.length + 1}, the letters and an end node`] } } : {}); }
    for (const q of d.q) { let cur = 0; const path = [0]; let ok = true; for (const c of q) { if (!nodes[cur].kids[c]) { ok = false; break; } cur = nodes[cur].kids[c]; path.push(cur); }
      const word = ok && nodes[cur].end, vars = [['query', q], ['letters found', path.length - 1]], line = `search("${q}") = ${word}`;
      const list = () => { const p = show(path, !ok); p[1] = L('results', res.concat(line)); return p; };
      s(7, !ok ? `search("${q}"): after ${path.length > 1 ? `"${q.slice(0, path.length - 1)}"` : 'the root'} there is no child "${q[path.length - 1]}". The walk breaks, so the answer is false.` : word ? `search("${q}"): the walk finds every letter, and the last node has an end mark. The answer is true.` : `search("${q}"): the walk finds every letter, but the last node has no end mark. No such word was inserted, so the answer is false.`, list(), vars, ok && !word ? { ask: { q: `The walk for "${q}" finds every letter, but the last node has no end mark. What does search return?`, right: 'false: it is only the start of a longer word', wrong: ['true: every letter was found', 'null: the walk broke off'] } } : {});
      res.push(`search("${q}") = ${word}, startsWith = ${ok}`);
      s(8, ok ? `startsWith("${q}"): the same walk finds every letter. The end mark does not matter here, so the answer is true.` : `startsWith("${q}"): the same walk breaks at "${q[path.length - 1]}", so no word starts like this. The answer is false.`, show(path, !ok), vars); }
    s(8, `All calls are done. Each walk took at most one step per letter of its word, no matter how many words are stored.`, show(), [['nodes', nodes.length]], { end: true }); F.res = res; return F; },
  check: (d, F, T) => { const t = new T.Trie(); d.words.forEach(w => t.insert(w)); return d.q.every((q, i) => F.res[i] === `search("${q}") = ${t.search(q)}, startsWith = ${t.startsWith(q)}`); } });
// math
const bits = (x, w = 8) => (x >>> 0).toString(2).padStart(w, '0').slice(-w).split('');
ALG.push({ id: 'xor', topic: 'math', name: 'Single number with XOR', lc: 136,
  code: ['function singleNumber(a) {', '  let acc = 0;', '  for (const x of a) acc ^= x;   // pairs cancel: x ^ x = 0', '  return acc;', '}'],
  presets: [{ a: [4, 1, 2, 1, 2] }, { a: [7, 3, 5, 3, 7] }, { a: [9] }], gen: () => { const u = [...new Set(R(4, 1, 15))]; const a = u.slice(0, -1).flatMap(x => [x, x]).concat([u[u.length - 1]]); return { a: a.sort(() => Math.random() - 0.5) }; },
  run(d) { const F = [], s = rec(F); let acc = 0, open = []; const rows = [];
    const show = i => [A('a', d.a, { cls: k => k === i ? 'on' : k < i ? 'pre' : '' }), G('bits', rows.concat([{ lab: `acc = ${acc}`, b: bits(acc) }]).map(r => r.b.map(v => ({ v, c: v === '1' ? 'sel' : '' }))), { rh: rows.map(r => r.lab).concat([`acc = ${acc}`]), ch: [7, 6, 5, 4, 3, 2, 1, 0].map(b => `2^${b}`) }), L('values without a partner so far', open)];
    s(2, 'acc starts at 0, because 0 ^ x = x: the first value goes in unchanged. x ^ x = 0, so a value that comes twice will disappear again.', show(-1), [['acc', acc]]);
    d.a.forEach((x, i) => { const old = acc, twin = open.includes(x); rows.push({ lab: `^ ${x}`, b: bits(x) }); acc ^= x; open = twin ? open.filter(y => y !== x) : open.concat([x]);
      const wrong = [...new Set([old + x, old, x, acc + 1])].filter(y => y !== acc).slice(0, 2).map(String);
      s(3, `${old} ^ ${x} = ${acc}. ${twin ? `This is the second ${x}. It flips the same bits back, so nothing of ${x} is left in acc.` : `This is the first ${x}. It flips the bits where ${x} has a 1, and it has no partner yet.`}`, show(i), [['x', x], ['acc', acc]], twin ? { ask: { q: `acc is ${old}, and now ${x} comes for the second time. What is acc after this step?`, right: String(acc), wrong } } : {}); });
    s(4, `Return ${acc}. ${d.a.length > 1 ? `Every pair has cancelled, and only ${acc} never met a partner.` : 'It is the only value, so there was nothing to cancel.'}`, show(d.a.length), [['answer', acc]], { end: true }); F.res = acc; return F; },
  check: (d, F, T) => F.res === T.singleNumber(d.a) });
ALG.push({ id: 'pop', topic: 'math', name: 'Count set bits with x & (x − 1)', lc: 191,
  code: ['function hammingWeight(x) {', '  let count = 0;', '  while (x) {', '    x &= x - 1;    // clears the lowest set bit', '    count++;', '  }', '  return count;', '}'],
  presets: [{ x: 22 }, { x: 128 }, { x: 237 }], gen: () => ({ x: R(1, 1, 255)[0] }),
  run(d) { const F = [], s = rec(F); let x = d.x, count = 0; const rows = [], b2 = v => v.toString(2);
    const lowIdx = v => bits(v).lastIndexOf('1');
    // Old values of x with the bit that was removed, then x itself, and x − 1 while the two are compared.
    const show = minus => { const low = x ? lowIdx(x) : 8, all = rows.map(v => [`was ${v}`, v, lowIdx(v), 'bad']).concat([[`x = ${x}`, x, low, 'on']], minus ? [[`x − 1 = ${x - 1}`, x - 1, -1, '']] : []);
      return [G('x in binary', all.map(([, v, at, c], ri) => bits(v).map((b, k) => ({ v: b, c: k === at ? c : minus && ri === all.length - 1 && k >= low ? 'r2' : b === '1' ? 'sel' : '' }))), { rh: all.map(r => r[0]), ch: [7, 6, 5, 4, 3, 2, 1, 0].map(b => `2^${b}`) })]; };
    s(2, `count starts at 0. x = ${x} is ${b2(x)} in binary. Each round will remove one 1 bit from x, so the number of rounds is the answer.`, show(false), [['x', x], ['count', 0]]);
    while (x) { const old = x, m = x - 1, low = x & -x;
      s(3, `x = ${x} is not 0. x − 1 = ${m}. Only the orange part differs: the lowest 1 bit became 0${low > 1 ? ', and the zeros below it became ones' : ''}.`, show(true), [['x', x], ['x − 1', m], ['count', count]]);
      rows.push(x); x &= x - 1; count++;
      const wrong = [...new Set([m, old | m, old >> 1, x + 1])].filter(y => y !== x).slice(0, 2).map(String);
      s(5, `${old} & ${m} = ${x}. The lowest 1 bit of ${old}, worth ${low}, is gone and all other bits are as before. count = ${count}.`, show(false), [['x', x], ['count', count]], { ask: { q: `x is ${old}, binary ${b2(old)}, and x − 1 is ${m}, binary ${b2(m)}. What is x & (x − 1)?`, right: String(x), wrong } }); }
    s(7, `x is 0, so no 1 bit is left. Return ${count}: ${count === 1 ? 'one round removed the only 1 bit' : `${count} rounds removed ${count} bits`}.`, show(false), [['x', 0], ['answer', count]], { end: true }); F.res = count; return F; },
  check: (d, F, T) => F.res === T.popcount(d.x) });
const NEW1 = (() => {
const NEW = [];
const push = x => NEW.push(x);
// ---------- arrays ----------
push({ topic: 'arrays', si: 2, id: 'disap', name: 'Find all numbers disappeared (index as storage)', lc: 448,
  code: ['function findDisappearedNumbers(a) {', '  for (const x of a) {', '    const i = Math.abs(x) - 1;', '    if (a[i] > 0) a[i] = -a[i];        // mark value i + 1 as seen', '  }', '  const out = [];', '  for (let i = 0; i < a.length; i++) if (a[i] > 0) out.push(i + 1);', '  return out;', '}'],
  presets: [{ a: [6, 4, 7, 1, 4, 2, 6, 5] }, { a: [3, 3, 3] }, { a: [2, 3, 1] }], gen: () => { const n = 8; return { a: R(n, 1, n) }; },
  run(d) { const a = d.a.slice(), F = [], s = rec(F), out = [];
    const show = (i, j) => [A('a (a negative sign means “the value at this index + 1 was seen”)', a, { cls: k => k === j ? 'on' : a[k] < 0 ? 'sel' : '', ptrs: i >= 0 ? [{ n: 'read', i, c: 'p1' }] : [] }), L('missing', out)];
    s(2, 'Values are in [1, n], so value v can use index v − 1 as its “seen” flag. Flipping the sign stores the flag without losing the value.', show(-1), []);
    for (let k = 0; k < a.length; k++) { const i = Math.abs(a[k]) - 1; const raw = a[k], v = Math.abs(raw), was = a[i] > 0, old = a[i]; if (was) a[i] = -a[i];
      const ask = { q: `${raw < 0 ? `The cell shows ${raw}, so the value is ${v}` : `The value is ${v}`}. Its place, index ${i}, holds ${old}. What now?`, right: was ? 'Make that number negative' : 'Leave it: it is marked already', wrong: [was ? 'Leave it: it is marked already' : 'Make that number negative', 'Write 0 there'] };
      s(4, `${raw < 0 ? `The cell shows ${raw}. Without the sign, the value is ${v}` : `Read ${v}`}. Its place is index ${i}. ${was ? `Mark it: ${old} becomes ${-old}.` : `${old} is negative already, so ${v} was seen before. Leave it.`}`, show(k, i), [['value', v], ['index', i]], { ask }); }
    for (let i = 0; i < a.length; i++) if (a[i] > 0) { out.push(i + 1); s(7, `a[${i}] is still positive: value ${i + 1} never appeared.`, show(-1, i), [['missing', i + 1]]); }
    s(8, `${out.length ? `Missing: ${out.join(', ')}.` : 'Every place is negative, so no value is missing.'} The signs of the array did the work of a set.`, show(-1), [], { end: true }); F.res = out; return F; },
  check: d => F => { const s = new Set(d.a), ex = []; for (let v = 1; v <= d.a.length; v++) if (!s.has(v)) ex.push(v); return JSON.stringify(F.res) === JSON.stringify(ex); } });
push({ topic: 'arrays', si: 3, id: 'zeroes', name: 'Set matrix zeroes (marks in the first row and column)', lc: 73,
  code: ['function setZeroes(m) {', '  const R = m.length, C = m[0].length;', '  const firstRow = m[0].includes(0);', '  const firstCol = m.some(row => row[0] === 0);', '', '  for (let i = 1; i < R; i++)          // mark', '    for (let j = 1; j < C; j++)', '      if (m[i][j] === 0) m[i][0] = m[0][j] = 0;', '', '  for (let i = 1; i < R; i++)          // fill', '    for (let j = 1; j < C; j++)', '      if (m[i][0] === 0 || m[0][j] === 0) m[i][j] = 0;', '', '  if (firstRow) m[0].fill(0);          // the marks go last', '  if (firstCol) for (const row of m) row[0] = 0;', '}'],
  presets: [{ m: [[1, 2, 0, 4], [5, 6, 7, 8], [9, 0, 3, 1]] }, { m: [[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]] }, { m: [[1, 1, 1], [1, 0, 1], [1, 1, 1]] }], gen: () => ({ m: Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => Math.random() < 0.15 ? 0 : R(1, 1, 9)[0])) }),
  run(d) { const m = d.m.map(r => r.slice()), Rn = m.length, Cn = m[0].length, F = [], s = rec(F), vars = [];
    const mark = (i, j) => (i === 0 || j === 0) && i + j > 0 && m[i][j] === 0 ? 'sel' : '';
    const show = cls => [G('matrix (the first row and column hold the marks)', m.map((row, i) => row.map((v, j) => ({ v, c: cls(i, j) }))), { rh: m.map((_, i) => i), ch: m[0].map((_, j) => j) })];
    const say = (line, note, cls, x) => s(line, note, show(cls), vars.slice(), x);
    say(2, 'We need one yes or no for each row and each column. The first column and the first row have exactly those sizes, so they can hold the marks.', (i, j) => (i === 0 || j === 0 ? 'pre' : ''));
    const fr = m[0].includes(0), fc = m.some(r => r[0] === 0);
    vars.push(['firstRow', fr]); say(3, `Save one fact before any mark is written: the first row has ${fr ? 'a' : 'no'} 0 of its own.`, i => (i === 0 ? 'on' : ''));
    vars.push(['firstCol', fc]); say(4, `The same for the first column: it has ${fc ? 'a' : 'no'} 0 of its own.`, (i, j) => (j === 0 ? 'on' : ''));
    let n = 0;
    for (let i = 1; i < Rn; i++) for (let j = 1; j < Cn; j++) if (m[i][j] === 0) { m[i][0] = 0; m[0][j] = 0; n++; say(8, `0 at row ${i}, column ${j}. Mark the start of row ${i} and the top of column ${j}. Both cells must end as 0 anyway, so nothing is lost.`, (a, b) => (a === i && b === j ? 'on' : (a === i && b === 0) || (a === 0 && b === j) ? 'hit' : mark(a, b))); }
    say(8, n ? 'All inside zeroes are marked. A 0 that was already in the first row or column works as a mark too.' : 'There is no 0 inside, so no new mark is written. A 0 already in the first row or column works as a mark.', mark);
    for (let i = 1; i < Rn; i++) for (let j = 1; j < Cn; j++) { const a = m[i][0] === 0, b = m[0][j] === 0, old = m[i][j]; if (a || b) m[i][j] = 0;
      const both = ['It must become 0', 'It keeps its value'], ask = { q: `Row ${i}, column ${j} holds ${old}. Its row mark is ${m[i][0]}, its column mark is ${m[0][j]}. What happens?`, right: both[a || b ? 0 : 1], wrong: [both[a || b ? 1 : 0]] };
      say(12, `Row ${i}, column ${j}: look left at ${m[i][0]} and up at ${m[0][j]}. ${a && b ? 'Both marks are 0' : a ? 'The row mark is 0' : b ? 'The column mark is 0' : 'Neither is 0'}, so ${a || b ? (old ? `${old} becomes 0` : 'it is 0') : `${old} stays`}.`, (x, y) => (x === i && y === j ? 'on' : (x === i && y === 0) || (x === 0 && y === j) ? 'hit' : mark(x, y)), old ? { ask } : {}); }
    if (fr) m[0].fill(0); say(14, fr ? 'The marks are used up. The first row had its own 0, so clear all of it.' : 'The marks are used up. The first row had no 0 of its own, so it stays as it is.', i => (i === 0 ? 'on' : ''), { ask: { q: `The inside is finished, and firstRow is ${fr}. What happens to the first row?`, right: fr ? 'Clear all of it' : 'Leave it as it is', wrong: [fr ? 'Leave it as it is' : 'Clear all of it', 'Put the old values back over the marks'] } });
    if (fc) for (const r of m) r[0] = 0; say(15, fc ? 'The first column had its own 0, so clear all of it.' : 'The first column had no 0 of its own, so it stays as it is.', (i, j) => (j === 0 ? 'on' : ''));
    say(15, 'Done in O(rows × columns) time. Only two extra variables were used, so the extra space is O(1).', (i, j) => (m[i][j] === 0 ? 'hit' : ''), { end: true }); F.res = m; return F; },
  check: d => F => { const zr = new Set(), zc = new Set(); d.m.forEach((r, i) => r.forEach((v, j) => { if (!v) { zr.add(i); zc.add(j); } })); return JSON.stringify(F.res) === JSON.stringify(d.m.map((r, i) => r.map((v, j) => zr.has(i) || zc.has(j) ? 0 : v))); } });
push({ topic: 'arrays', si: 4, id: 'bm', name: 'Majority element (Boyer–Moore voting)', lc: 169,
  code: ['function majorityElement(a) {', '  let cand = null, count = 0;', '  for (const x of a) {', '    if (count === 0) cand = x;          // start a new candidate', '    count += x === cand ? 1 : -1;       // pair off different values', '  }', '  return cand;', '}'],
  presets: [{ a: [2, 2, 1, 1, 1, 2, 2] }, { a: [1, 2, 4, 4, 4] }, { a: [6] }], gen: () => { const n = 7 + Math.floor(Math.random() * 3), maj = R(1, 1, 5)[0], k = Math.floor(n / 2) + 1; const a = Array(k).fill(maj).concat(R(n - k, 1, 5)); return { a: a.sort(() => Math.random() - 0.5) }; },
  run(d) { const a = d.a, F = [], s = rec(F); let cand = null, count = 0;
    const show = i => [A('a', a, { cls: k => k === i ? 'on' : k < i ? (a[k] === cand ? 'sel' : 'pre') : '' })];
    s(2, 'Pair off two different values and cancel them. Because the majority has more than half the elements, it cannot be fully cancelled, so it is the candidate left at the end.', show(-1), [['cand', 'null'], ['count', 0]]);
    a.forEach((x, i) => { const reset = count === 0, moves = ['It becomes the new candidate, with count 1', 'The candidate stays and the count goes up', 'The candidate stays and the count goes down'], same = reset && x === cand, now = reset ? 0 : x === cand ? 1 : 2;
      const ask = { q: `The candidate is ${cand} and the count is ${count}. The next value is ${x}. What happens?`, right: moves[now], wrong: moves.filter((_, k) => k !== now) };
      if (reset) cand = x; count += x === cand ? 1 : -1;
      s(5, `Index ${i}: ${reset ? `the count was 0, so ${x} becomes the candidate with count 1.` : x === cand ? `${x} is the candidate again. The count goes up to ${count}.` : `${x} is not ${cand}. The two cancel each other, and the count goes down to ${count}.`}`, show(i), [['cand', cand], ['count', count]], i && !same ? { ask } : {}); });
    s(7, `${cand} is left, so it is the majority. If a majority were not promised, a second pass would have to count ${cand}.`, show(a.length), [['answer', cand]], { end: true }); F.res = cand; return F; },
  check: d => F => d.a.filter(x => x === F.res).length > d.a.length / 2 });
// ---------- hash ----------
push({ topic: 'hash', si: 1, id: 'anagrams', name: 'Group anagrams (canonical key)', lc: 49,
  code: ['function groupAnagrams(words) {', '  const g = new Map();', '  for (const w of words) {', '    const c = new Array(26).fill(0);', '    for (const ch of w) c[ch.charCodeAt(0) - 97]++;', '    const key = c.join("#");                // same letters, same key', '    if (!g.has(key)) g.set(key, []);', '    g.get(key).push(w);', '  }', '  return [...g.values()];', '}'],
  presets: [{ w: ['deal', 'lead', 'lane', 'dale', 'lean', 'bead'] }, { w: ['bccccccccccc', 'bbbbbbbbbbbc'] }, { w: ['', 'b', ''] }], gen: () => ({ w: Array.from({ length: 6 }, () => R(2 + Math.floor(Math.random() * 2), 0, 2).map(x => 'abc'[x]).join('')) }),
  run(d) { const F = [], s = rec(F), g = new Map(), readable = c => c.map((v, i) => v ? String.fromCharCode(97 + i) + v : '').join('');
    const letters = [...new Set(d.w.join(''))].sort(), name = k => readable(k.split('#').map(Number)) || '26 zeroes';
    const show = (i, key) => [G('letter counts (only the letters that appear)', d.w.map((w, k) => (letters.length ? letters : ['–']).map(ch => ({ v: k <= i ? w.split(ch).length - 1 : '·', c: k === i ? 'on' : k < i ? 'pre' : '' }))), { rh: d.w.map(w => `"${w}"`), ch: letters.length ? letters : ['–'] }), L('groups (key → words)', [...g].map(([k, v]) => `${k === key ? '▶ ' : ''}${name(k)} → ${v.map(w => `"${w}"`).join(', ')}`), 'map')];
    s(2, 'Anagrams use the same letters the same number of times. So the letter counts of a word can be the name of its group.', show(-1), [['words', d.w.length]]);
    d.w.forEach((w, i) => { const c = new Array(26).fill(0); for (const ch of w) c[ch.charCodeAt(0) - 97]++; const key = c.join('#'), isNew = !g.has(key), nm = name(key), join = v => `Join the group of "${v[0]}"`, others = [...g].filter(([k]) => k !== key).map(([, v]) => join(v)).slice(0, isNew ? 2 : 1), vars = [['w', `"${w}"`], ['key', nm]];
      s(6, `Count the letters of "${w}" and join the 26 counts with "#". ${w ? `The key in short form, without zeroes, is ${nm}` : 'There are no letters, so the key is 26 zeroes'}.${i ? '' : ' The "#" keeps the counts 1, 11 apart from 11, 1.'}`, show(i), vars, i ? { ask: { q: `"${w}" has the key ${nm}. The map holds ${[...g].map(([k, v]) => `${name(k)} (group of "${v[0]}")`).join(', ')}. What happens?`, right: isNew ? 'Start a new group' : join(g.get(key)), wrong: isNew ? others : ['Start a new group', ...others] } } : {});
      if (isNew) { g.set(key, []); s(7, `No earlier word had the key ${nm}, so make an empty group for it.`, show(i, key), vars); }
      g.get(key).push(w); const v = g.get(key); s(8, v.length === 1 ? `"${w}" is the first word of its group.` : `"${w}" has the same counts as "${v[0]}", so it joins that group. The group now has ${v.length} words.`, show(i, key), vars); });
    s(10, `Return the ${g.size === 1 ? 'one group' : `${g.size} groups`}. Each letter was counted once, and no two words were compared with each other.`, show(d.w.length), [['groups', g.size]], { end: true }); F.res = [...g.values()]; return F; },
  check: d => F => { const key = w => w.split('').sort().join(''); const ex = new Map(); d.w.forEach(w => { if (!ex.has(key(w))) ex.set(key(w), []); ex.get(key(w)).push(w); }); return JSON.stringify(F.res.map(x => x.join()).sort()) === JSON.stringify([...ex.values()].map(x => x.join()).sort()); } });
push({ topic: 'hash', si: 3, id: 'topk', name: 'Top k frequent (bucket by frequency)', lc: 347,
  code: ['function topKFrequent(a, k) {', '  const cnt = new Map(); for (const x of a) cnt.set(x, (cnt.get(x) || 0) + 1);', '  const bucket = Array.from({ length: a.length + 1 }, () => []);', '  for (const [x, c] of cnt) bucket[c].push(x);     // index = frequency', '  const out = [];', '  for (let c = a.length; c > 0 && out.length < k; c--) out.push(...bucket[c]);', '  return out.slice(0, k);', '}'],
  presets: [{ a: [8, 3, 8, 5, 3, 8], k: 2 }, { a: [4, 4, 5, 6, 6, 6, 4, 7], k: 2 }, { a: [5, 5, 5], k: 1 }], gen: () => { for (;;) { const a = R(9, 1, 5), k = R(1, 1, 3)[0], n = [...new Set(a)].map(x => a.filter(y => y === x).length).sort((p, q) => q - p); if (n.length === k || n[k - 1] > n[k]) return { a, k }; } },
  run(d) { const a = d.a, F = [], s = rec(F), cnt = new Map(), bucket = Array.from({ length: a.length + 1 }, () => []), out = [];
    let made = false; const n = a.length, k = d.k, t = c => `${c} time${c === 1 ? '' : 's'}`;
    const show = (c, x) => [A('a', a, { cls: i => a[i] === x ? 'on' : '' }), L('counts (value → frequency)', [...cnt].map(([x, v]) => `${x} → ${v}`), 'map')].concat(made ? [G('buckets: index = frequency', [bucket.map((b, i) => ({ v: b.join(', ') || '·', c: i === c ? 'on' : '' }))], { ch: bucket.map((_, i) => i) })] : [], [L('out', out)]);
    for (const x of a) cnt.set(x, (cnt.get(x) || 0) + 1);
    s(2, `One pass over the array counts each value: ${[...cnt].map(([x, c]) => `${x} appears ${t(c)}`).join(', ')}.`, show(-1), [['n', n], ['k', k]]);
    made = true; s(3, `There are ${n} values, so no count can be above ${n}. Make buckets 0 to ${n}: the index is the count.`, show(-1), [['n', n], ['k', k]]);
    for (const [x, c] of cnt) { bucket[c].push(x); s(4, `${x} appears ${t(c)}, so it goes into bucket ${c}.${bucket[c].length > 1 ? ' Values with the same count share a bucket.' : ''}`, show(c, x), [['x', x], ['c', c]]); }
    for (let c = n; c > 0 && out.length < k; c--) {
      const from = c; while (c > 0 && !bucket[c].length) c--;
      if (from > c) s(6, `${from - c > 1 ? `Buckets ${from} down to ${c + 1} are` : `Bucket ${from} is`} empty: no value appears that often.`, show(c + 1), [['c', c + 1], ['out.length', out.length], ['k', k]]);
      if (c < 1) break;
      out.push(...bucket[c]); const m = out.length;
      s(6, `Bucket ${c} gives ${bucket[c].join(' and ')}. No unread value appears more often. out has ${m} of ${k}${m < k ? ', so go on down' : ', so the walk stops'}.`, show(c), [['c', c], ['out.length', m], ['k', k]], { ask: { q: `out has ${m - bucket[c].length} of k = ${k} values. Bucket ${c} holds ${bucket[c].join(' and ')}. What happens after taking this bucket?`, right: m < k ? 'Go on down: more values are needed' : 'Stop: enough values are found', wrong: [m < k ? 'Stop: lower buckets never matter' : 'Go on down: a lower bucket may be better'] } });
    }
    const res = out.slice(0, k); s(7, `Return [${res.join(', ')}]. The buckets gave the order by count, so nothing was sorted.`, show(-1), [['k', k]], { end: true }); F.res = res; return F; },
  check: d => F => { const c = new Map(); d.a.forEach(x => c.set(x, (c.get(x) || 0) + 1)); const fr = [...c.values()].sort((x, y) => y - x).slice(0, d.k); return F.res.length === d.k && JSON.stringify(F.res.map(x => c.get(x)).sort((x, y) => y - x)) === JSON.stringify(fr); } });
push({ topic: 'hash', si: 4, id: 'rset', name: 'Insert, delete, getRandom in O(1)', lc: 380,
  code: ['class RandomizedSet {', '  insert(x) { if (this.pos.has(x)) return false; this.pos.set(x, this.vals.length); this.vals.push(x); return true; }', '  remove(x) {', '    if (!this.pos.has(x)) return false;', '    const i = this.pos.get(x), last = this.vals.at(-1);', '    this.vals[i] = last; this.pos.set(last, i);    // move the last value into the hole', '    this.vals.pop(); this.pos.delete(x); return true;', '  }', '  getRandom() { return this.vals[Math.floor(Math.random() * this.vals.length)]; }', '}'],
  presets: [{ ops: [['insert', 1], ['insert', 5], ['insert', 3], ['remove', 5], ['insert', 7], ['remove', 1], ['insert', 3]] }, { ops: [['insert', 9], ['insert', 4], ['insert', 6], ['remove', 9], ['remove', 6]] }, { ops: [['insert', 4], ['remove', 4], ['remove', 4], ['insert', 4]] }], gen: () => { for (;;) { const ops = Array.from({ length: 8 }, () => [Math.random() < 0.6 ? 'insert' : 'remove', R(1, 1, 9)[0]]), left = new Set(); for (const [op, x] of ops) if (op === 'insert') left.add(x); else left.delete(x); if (left.size) return { ops }; } },
  run(d) { const vals = [], pos = new Map(), F = [], s = rec(F), log = [];
    const show = hl => [A('vals (array: random access)', vals, { cls: i => hl && hl.includes(i) ? 'on' : '' }), L('pos (value → index)', [...pos].map(([k, v]) => `${k} → ${v}`), 'map'), L('operations', log)];
    const list = () => vals.length ? `vals is [${vals.join(', ')}]` : 'vals is empty';
    s(1, 'The array makes a random pick easy: take any index. The map tells at which index each value stands, so nobody has to search the array.', show(), [['size', 0]]);
    for (const [op, x] of d.ops) { if (op === 'insert') { const ok = !pos.has(x), opts = ['Add it at the end, return true', 'Change nothing, return false'], ask = { q: `insert(${x}): ${list()}. What happens?`, right: opts[ok ? 0 : 1], wrong: [opts[ok ? 1 : 0]] }; if (ok) { pos.set(x, vals.length); vals.push(x); } log.push(`insert(${x}) → ${ok}`); s(2, ok ? `insert(${x}): it is new. Put it at the end of the array and store its index ${vals.length - 1} in the map.` : `insert(${x}): the map already has ${x} at index ${pos.get(x)}. A second copy would make ${x} twice as likely, so return false.`, show(ok ? [vals.length - 1] : [pos.get(x)]), [['x', x], ['size', vals.length]], { ask }); }
      else { if (!pos.has(x)) { log.push(`remove(${x}) → false`); s(4, `remove(${x}): the map has no ${x}, so there is nothing to remove. Return false.`, show(), [['x', x], ['size', vals.length]]); continue; } const i = pos.get(x), last = vals[vals.length - 1], vars = [['x', x], ['i', i], ['last', last]], before = vals.join(', ');
        s(5, `remove(${x}): the map says ${x} stands at index ${i}. The last value is ${last}${last === x ? ', the same one' : ''}.`, show([i, vals.length - 1]), vars);
        vals[i] = last; pos.set(last, i); s(6, last === x ? `${x} is already the last value, so it is written over itself. The same code works, with no special case.` : `Write ${last} over ${x} at index ${i}, and store the new index ${i} for ${last}. Now ${last} stands in two places, and the last place is not needed.`, show([i]), vars, last === x ? {} : { ask: { q: `vals is [${before}] and ${x} at index ${i} must go. What happens to index ${i}?`, right: `The last value, ${last}, is written there`, wrong: ['It stays empty', 'All later values move one place left'] } });
        vals.pop(); pos.delete(x); log.push(`remove(${x}) → true`); s(7, `Cut off the last place and delete ${x} from the map. ${vals.length ? 'The array has no hole, and no other value moved' : 'The set is empty again'}. Return true.`, show(), [['x', x], ['size', vals.length]]); } }
    s(9, vals.length === 1 ? `Only ${vals[0]} is stored, so getRandom always returns it.` : vals.length ? `getRandom picks one of the ${vals.length} indexes, each with the same chance. No index is empty, so every value has a fair chance.` : 'The set is empty now, so there is nothing to pick. getRandom is only called when a value is stored.', show(), [['size', vals.length]], { end: true }); F.res = vals.slice(); F.pos = pos; return F; },
  check: d => F => { const set = new Set(); for (const [op, x] of d.ops) op === 'insert' ? set.add(x) : set.delete(x); return F.res.length === set.size && F.res.every((v, i) => set.has(v) && F.pos.get(v) === i); } });
// ---------- sorting ----------
push({ topic: 'sort', si: 0, id: 'hidx', name: 'H-index (sort, then scan)', lc: 274,
  code: ['function hIndex(c) {', '  c.sort((a, b) => b - a);                    // most cited first', '  let h = 0;', '  while (h < c.length && c[h] >= h + 1) h++;  // h + 1 papers with ≥ h + 1 citations?', '  return h;', '}'],
  presets: [{ c: [5, 9, 1, 6, 3, 8, 5] }, { c: [10, 8, 9] }, { c: [0, 0] }], gen: () => ({ c: R(7, 0, 9) }),
  run(d) { const c = d.c.slice().sort((x, y) => y - x), F = [], s = rec(F); let h = 0;
    const show = () => [A('citations, sorted descending', c, { cls: i => i < h ? 'hit' : i === h ? 'on' : '' })];
    const cites = k => `${k} citation${k === 1 ? '' : 's'}`, look = () => ({ ask: { q: `h is ${h}. Paper ${h + 1} in this order has ${cites(c[h])}. What happens to h?`, opts: [`It grows to ${h + 1}`, `It stays ${h}, and the loop stops`, `It stays ${h}, and the next paper is tested`], ans: c[h] >= h + 1 ? 0 : 1 } });
    s(2, 'Sort from most cited to least cited. The first k papers are now the k best ones, so they are the best candidates for an h-index of k.', show(), [['papers', c.length]]);
    while (h < c.length && c[h] >= h + 1) { const ask = look(); h++; s(4, `Paper ${h} has ${cites(c[h - 1])}, and ${c[h - 1]} ≥ ${h}. ${h === 1 ? 'So 1 paper has at least 1 citation.' : `The papers before it have at least as many, so ${h} papers have ${h} or more.`} h = ${h}.`, show(), [['h', h], ['citations', c[h - 1]]], ask); }
    s(5, h < c.length ? `Paper ${h + 1} has ${cites(c[h])}, and ${c[h]} < ${h + 1}, so the loop stops. No later paper has more citations. The h-index is ${h}.` : `No paper is left to test. The h-index cannot be larger than the number of papers, so it is ${h}.`, show(), [['answer', h]], Object.assign({ end: true }, h < c.length ? look() : {})); F.res = h; return F; },
  check: d => F => { let b = 0; for (let h = 0; h <= d.c.length; h++) if (d.c.filter(x => x >= h).length >= h) b = h; return F.res === b; } });
push({ topic: 'sort', si: 1, id: 'largestnum', name: 'Largest number (a custom comparator)', lc: 179,
  code: ['function largestNumber(nums) {', '  const s = nums.map(String);', '  s.sort((a, b) => ((b + a) > (a + b) ? 1 : (b + a) < (a + b) ? -1 : 0));  // a first if a + b is larger', '  const out = s.join("");', '  return out[0] === "0" ? "0" : out;', '}'],
  presets: [{ a: [3, 30, 34, 5, 9] }, { a: [10, 2] }, { a: [0, 0] }], gen: () => ({ a: R(5, 0, 99) }),
  run(d) { const s0 = d.a.map(String), arr = s0.slice(), F = [], s = rec(F);
    const show = (i, j) => [A('strings (shown as an insertion sort; the engine’s sort uses the same comparator)', arr, { cls: k => k === i || k === j ? 'on' : '' })];
    s(3, 'To order two numbers, join them both ways. a goes first when a + b is larger than b + a. The sort applies this rule to pairs until every pair is right.', show(-1, -1), []);
    for (let i = 1; i < arr.length; i++) { let j = i; while (j > 0) { const a = arr[j - 1], b = arr[j], sw = b + a > a + b, same = a + b === b + a, win = sw ? b : a, lose = sw ? a : b;
      const why = Number(lose) > Number(win) ? `${lose} is the bigger number` : lose.length < win.length ? 'it has fewer digits' : `${lose} is the smaller number`;
      const ask = same ? {} : { ask: { q: `"${a}" stands in front of "${b}". Which one should go first?`, opts: [`"${win}", because "${win + lose}" is larger than "${lose + win}"`, `"${lose}", because ${why}`, 'It makes no difference'], ans: 0 } };
      s(3, same ? `Both ways give "${a + b}", so the order of these two does not matter. They stay.` : `Joined both ways, "${a}" and "${b}" give "${a + b}" and "${b + a}". "${win + lose}" is larger, so "${win}" ${sw ? 'moves in front' : 'stays in front'}.`, show(j - 1, j), [['a + b', a + b], ['b + a', b + a]], ask); if (!sw) break; [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]]; j--; } }
    const out = arr.join(''), res = out[0] === '0' ? '0' : out; s(5, out[0] === '0' ? `Joined, this is "${out}". It starts with 0, so every number is 0. Return "0".` : `Every pair is in the right order. Join the texts: "${res}".`, show(-1, -1), [['answer', res]], { end: true }); F.res = res; return F; },
  check: d => F => { const s = d.a.map(String).sort((a, b) => (b + a > a + b ? 1 : b + a < a + b ? -1 : 0)).join(''); return F.res === (s[0] === '0' ? '0' : s); } });
push({ topic: 'sort', si: 4, id: 'countsort', name: 'Relative sort array (counting sort)', lc: 1122,
  code: ['function relativeSortArray(a, order) {', '  const cnt = new Array(1001).fill(0);', '  for (const x of a) cnt[x]++;                                     // count each value', '  const out = [];', '  for (const x of order) while (cnt[x]-- > 0) out.push(x);          // values in the given order', '  for (let v = 0; v <= 1000; v++) while (cnt[v]-- > 0) out.push(v);  // the rest ascending', '  return out;', '}'],
  presets: [{ a: [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19], o: [2, 1, 4, 3, 9, 6] }, { a: [5, 3, 5, 1, 8, 3], o: [5, 1] }], gen: () => { const a = R(9, 0, 9); return { a, o: [...new Set(a)].slice(0, 3) }; },
  run(d) { const mx = Math.max(...d.a), cnt = new Array(mx + 1).fill(0), out = [], F = [], s = rec(F);
    const show = v => [A('a', d.a), A('cnt (index = value)', cnt, { cls: i => i === v ? 'on' : cnt[i] ? 'sel' : 'out' }), L('order', d.o), L('out', out)];
    s(2, 'Values are small integers, so count them instead of comparing: O(n + range), no comparison sort.', show(-1), []);
    for (const x of d.a) cnt[x]++; s(3, 'One pass counts every value.', show(-1), []);
    for (const x of d.o) { while (cnt[x] > 0) { cnt[x]--; out.push(x); } s(5, `Emit every ${x}, in the order given.`, show(x), []); }
    for (let v = 0; v <= mx; v++) if (cnt[v] > 0) { while (cnt[v] > 0) { cnt[v]--; out.push(v); } s(6, `${v} is not in the order list: emit it in ascending position.`, show(v), []); }
    s(7, `Done: [${out.join(', ')}]. O(n + range) time.`, show(-1), [], { end: true }); F.res = out; return F; },
  check: d => F => { const pos = new Map(d.o.map((x, i) => [x, i])); const ex = d.a.slice().sort((x, y) => (pos.has(x) ? pos.get(x) : 1e9 + x) - (pos.has(y) ? pos.get(y) : 1e9 + y)); return JSON.stringify(F.res) === JSON.stringify(ex); } });
// ---------- binary search ----------
push({ topic: 'bs', si: 2, id: 'rotated', name: 'Search in a rotated sorted array', lc: 33,
  code: ['function search(a, x) {', '  let lo = 0, hi = a.length - 1;', '  while (lo <= hi) {', '    const m = (lo + hi) >> 1;', '    if (a[m] === x) return m;', '    if (a[lo] <= a[m]) {                                  // left half is sorted', '      if (a[lo] <= x && x < a[m]) hi = m - 1; else lo = m + 1;', '    } else {                                              // right half is sorted', '      if (a[m] < x && x <= a[hi]) lo = m + 1; else hi = m - 1;', '    }', '  }', '  return -1;', '}'],
  presets: [{ a: [4, 5, 6, 7, 0, 1, 2], x: 0 }, { a: [4, 5, 6, 7, 0, 1, 2], x: 3 }, { a: [6, 7, 1, 2, 3, 4, 5], x: 6 }], gen: () => { const u = [...new Set(R(9, 0, 30))].sort((p, q) => p - q), k = Math.floor(Math.random() * u.length); const a = u.slice(k).concat(u.slice(0, k)); return { a, x: Math.random() < 0.7 ? a[Math.floor(Math.random() * a.length)] : 31 }; },
  run(d) { const a = d.a, F = [], s = rec(F); let lo = 0, hi = a.length - 1;
    const show = (m, half) => [A('a (sorted, then rotated)', a, { cls: i => i < lo || i > hi ? 'out' : i === m ? 'on' : half === 'L' && i >= lo && i < m ? 'sel' : half === 'R' && i > m && i <= hi ? 'sel' : '', ptrs: [{ n: 'lo', i: Math.min(lo, a.length - 1), c: 'p1' }, { n: 'hi', i: Math.max(hi, 0), c: 'p2' }].concat(m !== undefined ? [{ n: 'mid', i: m, c: 'p3' }] : []) })];
    s(2, `Find ${d.x}. The whole array is not sorted, but wherever you cut it, at least one half is. The two ends of a sorted half tell whether ${d.x} can be in it.`, show(), [['x', d.x], ['lo', lo], ['hi', hi]]);
    while (lo <= hi) { const m = (lo + hi) >> 1, vars = [['x', d.x], ['lo', lo], ['hi', hi], ['m', m]];
      if (a[m] === d.x) { s(5, `The middle of ${lo} and ${hi} is index ${m}. It holds ${d.x}, the target. Return ${m}.`, show(m), [['answer', m]], { end: true }); F.res = m; return F; }
      s(4, `The middle of ${lo} and ${hi} is index ${m}. It holds ${a[m]}, not ${d.x}, so index ${m} is ruled out. Which half is sorted?`, show(m), vars);
      const leftSorted = a[lo] <= a[m], half = leftSorted ? 'L' : 'R'; const ask = { q: `a[lo] = ${a[lo]} and a[m] = ${a[m]}. Which half is sorted for certain?`, opts: ['The left half, from lo to m', 'The right half, from m to hi'], ans: leftSorted ? 0 : 1 };
      s(6, leftSorted ? `a[lo] = ${a[lo]} is not above a[m] = ${a[m]}. So there is no drop between them: the left half is sorted.` : `a[lo] = ${a[lo]} is above a[m] = ${a[m]}. So the drop is in the left half, and the right half is sorted.`, show(m, half), vars, lo < hi ? { ask } : {});
      if (leftSorted) { const first = a[lo], inside = first <= d.x && d.x < a[m]; if (inside) hi = m - 1; else lo = m + 1; s(7, lo - 1 === m && first === a[m] ? `The left half is only index ${m}, and that is ruled out. Go right: lo = ${lo}.` : `The left half starts at ${first} and ends below ${a[m]}. ${d.x} is ${inside ? `in that span: go left, hi = ${hi}` : `not in that span: go right, lo = ${lo}`}.`, show(), [['x', d.x], ['lo', lo], ['hi', hi]]); }
      else { const top = a[hi], inside = a[m] < d.x && d.x <= top; if (inside) lo = m + 1; else hi = m - 1; s(9, `The right half starts above ${a[m]} and ends at ${top}. ${d.x} is ${inside ? `in that span: go right, lo = ${lo}` : `not in that span: go left, hi = ${hi}`}.`, show(), [['x', d.x], ['lo', lo], ['hi', hi]]); } }
    s(12, `lo = ${lo} has passed hi = ${hi}, so no index is left. ${d.x} is not in the array: return −1.`, show(), [['answer', -1]], { end: true }); F.res = -1; return F; },
  check: d => F => F.res === d.a.indexOf(d.x) });
push({ topic: 'bs', si: 3, id: 'peak', name: 'Find a peak element', lc: 162,
  code: ['function findPeakElement(a) {', '  let lo = 0, hi = a.length - 1;', '  while (lo < hi) {', '    const mid = (lo + hi) >> 1;', '    if (a[mid] < a[mid + 1]) lo = mid + 1;   // uphill to the right: a peak is there', '    else hi = mid;                           // downhill: mid or the left has a peak', '  }', '  return lo;', '}'],
  presets: [{ a: [1, 4, 7, 5, 3, 9, 2] }, { a: [1, 2, 3, 5, 8] }, { a: [7] }], gen: () => { const a = [R(1, 0, 9)[0]]; for (let i = 1; i < 9; i++) { let v; do v = R(1, 0, 9)[0]; while (v === a[i - 1]); a.push(v); } return { a }; },
  run(d) { const a = d.a, F = [], s = rec(F); let lo = 0, hi = a.length - 1;
    const show = (m, done) => [B('a (outside the array counts as lower than everything)', a, { cls: i => done && i === lo ? 'best' : i < lo || i > hi ? '' : i === m ? 'on' : 'sel', ptrs: [{ n: 'lo', i: lo, c: 'p1' }, { n: 'hi', i: hi, c: 'p2' }].concat(m !== undefined ? [{ n: 'mid', i: m, c: 'p3' }] : []) })];
    s(2, 'The array is not sorted. But one look at a value and its right neighbour shows which way is uphill, and uphill there is always a peak.', show(), [['lo', lo], ['hi', hi]]);
    while (lo < hi) { const m = (lo + hi) >> 1, up = a[m] < a[m + 1]; const ask = { q: `a[mid] = ${a[m]}, a[mid + 1] = ${a[m + 1]}. Which side surely has a peak?`, opts: ['Right: we are going uphill', 'Left, including mid: we are going downhill'], ans: up ? 0 : 1 };
      s(4, `mid = (${lo} + ${hi}) >> 1 = ${m}. Compare ${a[m]} with its right neighbour ${a[m + 1]}.`, show(m), [['lo', lo], ['hi', hi], ['mid', m]]);
      if (up) { lo = m + 1; s(5, `${a[m]} < ${a[m + 1]}: to the right it goes up. It must come down again at some point, at the latest at the edge. So a peak is there: lo = ${lo}.`, show(m), [['lo', lo], ['hi', hi]], { ask }); } else { hi = m; s(6, `${a[m]} > ${a[m + 1]}: to the right it goes down. So index ${m} is a peak, or walking left from it goes up to one: hi = ${hi}.`, show(m), [['lo', lo], ['hi', hi]], { ask }); } }
    s(8, `lo and hi meet at index ${lo}. Its value ${a[lo]} is a peak${a[lo] < Math.max(...a) ? ". It is not the largest value, but any peak is a right answer" : ""}.`, show(undefined, true), [['answer', lo]], { end: true }); F.res = lo; return F; },
  check: d => F => { const i = F.res, a = d.a; return (i === 0 || a[i] > a[i - 1]) && (i === a.length - 1 || a[i] > a[i + 1]); } });
push({ topic: 'bs', si: 4, id: 'median2', name: 'Median of two sorted arrays (partition search)', lc: 4,
  code: ['function findMedianSortedArrays(A, B) {', '  if (A.length > B.length) [A, B] = [B, A];             // search the shorter array', '  const m = A.length, n = B.length, half = (m + n + 1) >> 1;', '  let lo = 0, hi = m;', '  while (lo <= hi) {', '    const i = (lo + hi) >> 1, j = half - i;            // i from A, j from B on the left', '    const Al = i ? A[i - 1] : -Infinity, Ar = i < m ? A[i] : Infinity;', '    const Bl = j ? B[j - 1] : -Infinity, Br = j < n ? B[j] : Infinity;', '    if (Al <= Br && Bl <= Ar) return (m + n) % 2 ? Math.max(Al, Bl) : (Math.max(Al, Bl) + Math.min(Ar, Br)) / 2;', '    if (Al > Br) hi = i - 1; else lo = i + 1;', '  }', '}'],
  presets: [{ A: [1, 3, 8, 9, 15], B: [7, 11, 18, 19, 21, 25] }, { A: [1, 2], B: [3, 4] }, { A: [5, 9, 14, 20], B: [7] }], gen: () => ({ A: R(1 + Math.floor(Math.random() * 5), 0, 30).sort((p, q) => p - q), B: R(1 + Math.floor(Math.random() * 6), 0, 30).sort((p, q) => p - q) }),
  run(d) { let A = d.A, B = d.B; const F = [], s = rec(F), swap = A.length > B.length; if (swap) [A, B] = [B, A]; const m = A.length, n = B.length, half = (m + n + 1) >> 1; let lo = 0, hi = m;
    const fmt = x => x === Infinity ? '∞' : x === -Infinity ? '−∞' : x;
    const show = (i, j) => [A2('A, the shorter array (marked = left part)', A, i), A2('B (marked = left part)', B, j)];
    function A2(label, arr, cut) { return { t: 'arr', label, cells: arr.map((v, k) => ({ v, c: cut !== undefined && k < cut ? 'sel' : '' })), ptrs: [] }; }
    if (swap) s(2, `The first array is longer, so the two change places. We search the cut in the shorter one: A = [${A.join(", ")}].`, show(), [['m', m], ['n', n]]);
    s(3, `Split all ${m + n} values into a left part of ${half} and a right part. If A gives i values to the left part, B must give ${half} − i. So only i is unknown.`, show(), [['m', m], ['n', n], ['half', half]]);
    s(4, `A can give any number from 0 to ${m}. Binary search that number.`, show(), [['half', half], ['lo', lo], ['hi', hi]]);
    while (lo <= hi) { const i = (lo + hi) >> 1, j = half - i; const Al = i ? A[i - 1] : -Infinity, Ar = i < m ? A[i] : Infinity, Bl = j ? B[j - 1] : -Infinity, Br = j < n ? B[j] : Infinity, good = Al <= Br && Bl <= Ar;
      const edge = [['Al', fmt(Al)], ['Ar', fmt(Ar)], ['Bl', fmt(Bl)], ['Br', fmt(Br)]];
      s(6, `Try i = ${i}, the middle of ${lo} and ${hi}. A gives ${i} to the left part and B gives ${half} − ${i} = ${j}.`, show(i, j), [['lo', lo], ['hi', hi], ['i', i], ['j', j]]);
      s(8, `Read the values next to the cuts. Left part: ${fmt(Al)} from A and ${fmt(Bl)} from B. Right part: ${fmt(Ar)} from A and ${fmt(Br)} from B.${[Al, Ar, Bl, Br].some(x => !Number.isFinite(x)) ? " An infinity stands for an empty side." : ""}`, show(i, j), [['i', i], ['j', j]].concat(edge));
      const names = ['The cut is right', 'Take fewer from A', 'Take more from A'], k = good ? 0 : Al > Br ? 1 : 2;
      const ask = { q: `Left of the cuts: ${fmt(Al)} in A, ${fmt(Bl)} in B. Right of them: ${fmt(Ar)} in A, ${fmt(Br)} in B. What follows?`, right: names[k], wrong: names.filter((_, x) => x !== k) };
      if (good) { const odd = (m + n) % 2, big = Math.max(Al, Bl), small = Math.min(Ar, Br), res = odd ? big : (big + small) / 2; s(9, `${fmt(Al)} ≤ ${fmt(Br)} and ${fmt(Bl)} ≤ ${fmt(Ar)}: nothing on the left is above anything on the right. ${odd ? `The total is odd, so the median is the largest left value: ${res}` : `The total is even, so the median is the mean of ${big} (largest left) and ${small} (smallest right): ${res}`}.`, show(i, j), [['answer', res]], { ask, end: true }); F.res = res; return F; }
      if (Al > Br) { hi = i - 1; s(10, `${fmt(Al)} from A is in the left part, but ${fmt(Br)} from B is smaller and in the right part. A gave too many: hi = ${hi}.`, show(i, j), [['lo', lo], ['hi', hi]], { ask }); } else { lo = i + 1; s(10, `${fmt(Bl)} from B is in the left part, but ${fmt(Ar)} from A is smaller and in the right part. A gave too few: lo = ${lo}.`, show(i, j), [['lo', lo], ['hi', hi]], { ask }); } } },
  check: d => F => { const all = d.A.concat(d.B).sort((p, q) => p - q), N = all.length; const med = N % 2 ? all[(N - 1) / 2] : (all[N / 2 - 1] + all[N / 2]) / 2; return F.res === med; } });
return NEW;

})();
const NEW2 = (() => {
const NEW = []; const push = x => NEW.push(x);
const ivGen = () => Array.from({ length: 5 }, () => { const a = R(1, 0, 14)[0]; return [a, a + R(1, 1, 5)[0]]; });
// ---------- intervals ----------
push({ topic: 'intervals', si: 1, id: 'erase', name: 'Non-overlapping intervals (earliest end first)', lc: 435,
  code: ['function eraseOverlapIntervals(iv) {', '  iv.sort((a, b) => a[1] - b[1]);       // earliest end first', '  let end = -Infinity, keep = 0;', '  for (const [s, e] of iv) {', '    if (s >= end) { keep++; end = e; }   // fits after the last kept interval', '  }', '  return iv.length - keep;', '}'],
  presets: [{ iv: [[4, 7], [1, 3], [5, 12], [2, 5], [7, 10], [6, 8]] }, { iv: [[1, 20], [2, 5], [6, 9], [10, 12]] }, { iv: [[1, 2], [2, 3], [3, 4]] }], gen: () => ({ iv: ivGen() }),
  run(d) { const iv = d.iv.map(x => x.slice()).sort((a, b) => a[1] - b[1]), F = [], s = rec(F), kept = new Set(), drop = new Set(); let end = -Infinity, keep = 0; const lo = Math.min(...iv.map(x => x[0])), hi = Math.max(...iv.map(x => x[1]));
    const show = (cur) => [TM('intervals, sorted by end', iv.map((x, i) => ({ a: x[0], b: x[1], c: i === cur ? 'on' : kept.has(i) ? 'hit' : drop.has(i) ? 'pre' : '', lab: `[${x[0]}, ${x[1]}]${drop.has(i) ? " removed" : ""}` })), lo, hi, end === -Infinity ? null : end)];
    s(2, 'Turn the question around: keep as many as possible, and the rest is removed. The intervals are sorted by end. Nothing is kept yet.', show(-1), []);
    iv.forEach(([a, b], i) => { const fits = a >= end, was = end; const ask = was === -Infinity ? {} : { ask: { q: `[${a}, ${b}] comes next, and the last kept end is ${end}. Keep it?`, opts: ['Keep: it starts at or after that end', 'Remove: it starts before that end'], ans: fits ? 0 : 1 } };
      if (fits) { keep++; end = b; kept.add(i); s(5, was === -Infinity ? `[${a}, ${b}] ends first of all, so it leaves the most room for the others. Keep it. The last kept end is now ${b} (dashed line).` : `[${a}, ${b}] starts at ${a}, and ${a} ≥ ${was}${a === was ? ": they only touch" : ""}. Keep it. The last kept end moves to ${b}.`, show(i), [['keep', keep], ['end', end]], ask); } else { drop.add(i); s(5, `[${a}, ${b}] starts at ${a}, before ${end}. It overlaps the last kept interval, which ends no later. So this is the one to remove.`, show(i), [['keep', keep], ['end', end]], ask); } });
    const res = iv.length - keep; s(7, `${keep} of ${iv.length} intervals can stay, so ${iv.length} − ${keep} = ${res} must be removed.`, show(-1), [['keep', keep], ['answer', res]], { end: true }); F.res = res; return F; },
  check: (d, F, T) => F.res === T.eraseOverlap(d.iv) });
push({ topic: 'intervals', si: 3, id: 'insertiv', name: 'Insert interval (three phases)', lc: 57,
  code: ['function insert(iv, nw) {', '  const out = []; let i = 0;', '  while (i < iv.length && iv[i][1] < nw[0]) out.push(iv[i++]);      // ends before: copy', '  while (i < iv.length && iv[i][0] <= nw[1]) {                        // overlaps: merge', '    nw = [Math.min(nw[0], iv[i][0]), Math.max(nw[1], iv[i][1])]; i++;', '  }', '  out.push(nw);', '  while (i < iv.length) out.push(iv[i++]);                           // the rest', '  return out;', '}'],
  presets: [{ iv: [[1, 2], [3, 4], [6, 8], [9, 10], [12, 14]], nw: [7, 9] }, { iv: [[1, 2], [8, 9]], nw: [4, 5] }, { iv: [], nw: [4, 6] }], gen: () => { const iv = []; let t = R(1, 0, 2)[0]; for (let k = 0; k < 5; k++) { const a = t + R(1, 1, 3)[0], b = a + R(1, 0, 2)[0]; iv.push([a, b]); t = b; } const a = R(1, 0, t)[0]; return { iv, nw: [a, a + R(1, 0, 6)[0]] }; },
  run(d) { const iv = d.iv, F = [], s = rec(F), out = []; let nw = d.nw.slice(), i = 0; const lo = Math.min(nw[0], ...iv.map(x => x[0])), hi = Math.max(nw[1], ...iv.map(x => x[1]));
    const T = x => `[${x[0]}, ${x[1]}]`;
    const show = cur => [TM('existing intervals (sorted, no overlaps)', iv.map((x, k) => ({ a: x[0], b: x[1], c: k === cur ? 'on' : k < i ? 'pre' : '', lab: T(x) })), lo, hi), TM('new interval (it grows when it merges)', [{ a: nw[0], b: nw[1], c: 'sel', lab: T(nw) }], lo, hi), TM('output', out.map(x => ({ a: x[0], b: x[1], c: 'hit', lab: T(x) })), lo, hi)];
    const vars = () => [['i', i], ['nw', T(nw)]], kinds = ['It ends before the new one: copy it', 'It overlaps the new one: merge them', 'It starts after the new one: copy it'];
    const ask = k => ({ ask: { q: `Next is ${T(iv[i])}, and the new interval is ${T(nw)}. What happens?`, right: kinds[k], wrong: kinds.filter((_, x) => x !== k) } });
    s(2, `The list is sorted and has no overlaps. The new interval is ${T(nw)}. Walk once from left to right and compare each interval with it.`, show(-1), vars());
    while (i < iv.length && iv[i][1] < nw[0]) { const q = ask(0); out.push(iv[i]); s(3, `${T(iv[i])} ends at ${iv[i][1]}, before the new one starts at ${nw[0]}. They cannot overlap: copy it.`, show(i), vars(), q); i++; }
    while (i < iv.length && iv[i][0] <= nw[1]) { const q = ask(1), was = nw; nw = [Math.min(nw[0], iv[i][0]), Math.max(nw[1], iv[i][1])]; s(5, `${T(iv[i])} starts at ${iv[i][0]}, not after ${was[1]}, so it overlaps ${T(was)}. Smaller start and larger end: the new one is now ${T(nw)}.`, show(i), vars(), q); i++; }
    out.push(nw); s(7, `${i < iv.length ? `${T(iv[i])} starts after ${nw[1]}, so nothing more can overlap` : "No interval is left to merge"}. Add ${T(nw)} to the output, once.`, show(-1), vars());
    while (i < iv.length) { out.push(iv[i]); s(8, `${T(iv[i])} comes after the new interval: copy it unchanged.`, show(i), vars()); i++; }
    s(9, `Done after one walk: ${out.map(T).join(", ")}.`, show(-1), [['intervals', out.length]], { end: true }); F.res = out; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.mergeIntervals(d.iv.concat([d.nw]))) });
// ---------- stacks ----------
push({ topic: 'stack', si: 0, id: 'parens', name: 'Valid parentheses', lc: 20,
  code: ['function isValid(s) {', '  const st = [], pair = { ")": "(", "]": "[", "}": "{" };', '  for (const c of s) {', '    if (!pair[c]) st.push(c);                  // opener: wait for its closer', '    else if (st.pop() !== pair[c]) return false;', '  }', '  return st.length === 0;', '}'],
  presets: [{ s: '({[]})[]' }, { s: '([)]' }, { s: '((()' }], gen: () => ({ s: R(8, 0, 5).map(x => '()[]{}'[x]).join('') }),
  run(d) { const F = [], s = rec(F), st = [], pair = { ')': '(', ']': '[', '}': '{' };
    const show = i => [A('s', d.s.split(''), { cls: k => k === i ? 'on' : k < i ? 'pre' : '' }), L('stack of open brackets', st, 'stack')]; let closed = 0;
    s(2, 'The stack will hold every bracket that is open and not closed yet. The newest one is on top.', show(-1), [['open', 0]]);
    for (let i = 0; i < d.s.length; i++) { const c = d.s[i], vars = () => [['i', i], ['c', c], ['open', st.length]];
      if (!pair[c]) { st.push(c); s(4, `'${c}' at index ${i} opens. Push it. It must now be closed before ${st.length > 1 ? `the '${st[st.length - 2]}' below it` : 'the string ends'}.`, show(i), vars()); }
      else { const top = st.pop(); const ok = top === pair[c]; const right = ok ? `Pop '${top}' and go on` : 'Return false at once', more = ok ? (closed++ ? { ask: { q: `'${c}' at index ${i} arrives, and '${top}' is on top of the stack. What happens?`, right, wrong: ['Return false at once', `Push '${c}' too`] } } : {}) : { ask: { q: `'${c}' at index ${i} arrives, and ${top ? `'${top}' is on top of the stack` : 'the stack is empty'}. What happens?`, right, wrong: [top ? `Look for '${pair[c]}' deeper in the stack` : `Push '${c}' and wait for its partner`, `Skip '${c}' and go on`] } };
        if (!ok) { s(5, top ? `'${c}' needs '${pair[c]}' on top, but '${top}' is there and must close first. No later bracket can repair this. Return false.` : `'${c}' needs '${pair[c]}' on top, but nothing is open. Return false.`, show(i), vars(), Object.assign(more, { end: true })); F.res = false; return F; }
        s(5, `'${c}' at index ${i} closes the newest open bracket, '${top}'. They match, so pop. ${st.length ? `Now '${st[st.length - 1]}' is on top.` : 'Nothing is open now.'}`, show(i), vars(), more); } }
    const res = st.length === 0; s(7, res ? 'The string is over and the stack is empty: every bracket was closed in the right order. Return true.' : `The string is over, but ${st.length} bracket${st.length > 1 ? 's are' : ' is'} still open. Return false.`, show(d.s.length), [['open', st.length], ['answer', res]], { end: true }); F.res = res; return F; },
  check: d => F => { let t = d.s, p; do { p = t; t = t.replace(/\(\)|\[\]|\{\}/g, ''); } while (t !== p); return F.res === (t === ''); } });
push({ topic: 'stack', si: 4, id: 'rpn', name: 'Evaluate reverse Polish notation', lc: 150,
  code: ['function evalRPN(tokens) {', '  const st = [];', '  for (const t of tokens) {', '    if (!"+-*/".includes(t)) { st.push(Number(t)); continue; }', '    const b = st.pop(), a = st.pop();          // order matters for − and /', '    st.push(t === "+" ? a + b : t === "-" ? a - b : t === "*" ? a * b : Math.trunc(a / b));', '  }', '  return st[0];', '}'],
  presets: [{ t: ['2', '1', '+', '3', '*'] }, { t: ['5', '1', '2', '+', '-'] }, { t: ['4', '-7', '2', '/', '+'] }],
  gen: () => { const t = [], st = []; const push2 = () => { const v = R(1, 1, 9)[0]; t.push(String(v)); st.push(v); }; push2(); push2(); for (let k = 0; k < 4; k++) { if (Math.random() < 0.5) push2(); while (st.length >= 2 && Math.random() < 0.7) { const b = st.pop(), a = st.pop(); let op = '+-*/'[Math.floor(Math.random() * 4)]; if (op === '/' && b === 0) op = '+'; t.push(op); st.push(op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : Math.trunc(a / b)); } } while (st.length >= 2) { const b = st.pop(), a = st.pop(); t.push('+'); st.push(a + b); } return { t }; },
  run(d) { const F = [], s = rec(F), st = [];
    const show = i => [A('tokens', d.t, { cls: k => k === i ? 'on' : k < i ? 'pre' : '' }), L('operand stack', st, 'stack')];
    const all = () => st.join(', '); let ops = 0;
    s(2, 'The stack will hold every value that no operator has used yet. The newest one is on top.', show(-1), [['tokens', d.t.length]]);
    d.t.forEach((t, i) => { if (!'+-*/'.includes(t) || (t === '-' && false)) { st.push(Number(t)); s(4, `Token ${i} is the number ${t}. Push it. Waiting values: ${all()}.`, show(i), [['i', i], ['t', t]]); return; }
      const was = st.slice();
      const b = st.pop(), a = st.pop(), v = t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b); st.push(v);
      s(6, `"${t}" takes the two newest values: first b = ${b}, then a = ${a}. ${a} ${t} ${b < 0 ? `(${b})` : b} = ${v}${t === '/' && a % b !== 0 ? ', cut toward zero' : ''}. Push ${v}.`, show(i), [['i', i], ['t', t], ['a', a], ['b', b]], ops++ ? { ask: { q: `"${t}" arrives, and the stack holds [${was.join(', ')}]. What does it hold after this step?`, right: `[${was.slice(0, -2).concat(v).join(', ')}]`, wrong: [`[${was.concat(v).join(', ')}]`, `[${was.slice(0, -1).concat(v).join(', ')}]`] } } : {}); });
    s(8, `All tokens are read. The one value left on the stack, ${st[0]}, is the answer.`, show(d.t.length), [['answer', st[0]]], { end: true }); F.res = st[0]; return F; },
  check: d => F => { const st = []; for (const t of d.t) { if (!'+-*/'.includes(t) || /^-?\d+$/.test(t)) { if (/^-?\d+$/.test(t)) { st.push(Number(t)); continue; } } const b = st.pop(), a = st.pop(); st.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b)); } return F.res === st[0]; } });
// ---------- linked lists ----------
push({ topic: 'll', si: 1, id: 'merge2', name: 'Merge two sorted lists (dummy head)', lc: 21,
  code: ['function mergeTwoLists(a, b) {', '  const dummy = { next: null }; let tail = dummy;', '  while (a && b) {', '    if (a.val <= b.val) { tail.next = a; a = a.next; }', '    else { tail.next = b; b = b.next; }', '    tail = tail.next;', '  }', '  tail.next = a || b;              // attach whatever is left', '  return dummy.next;               // no special case for the head', '}'],
  presets: [{ a: [1, 2, 4], b: [1, 3, 4] }, { a: [2, 6, 7, 9], b: [1, 8] }, { a: [], b: [3, 5] }], gen: () => ({ a: R(1 + Math.floor(Math.random() * 4), 0, 9).sort((p, q) => p - q), b: R(1 + Math.floor(Math.random() * 4), 0, 9).sort((p, q) => p - q) }),
  run(d) { const F = [], s = rec(F), out = ['D']; let i = 0, j = 0;
    const chain = (lab, vals, ptr, done) => CH(lab, vals, vals.map((_, k) => k + 1 < vals.length ? k + 1 : -1), { cls: k => k < done ? 'pre' : '', ptrs: ptr !== null && ptr < vals.length ? [{ n: lab === 'list a' ? 'a' : 'b', i: ptr, c: lab === 'list a' ? 'p1' : 'p2' }] : [] });
    const show = () => [chain('list a', d.a, i, i), chain('list b', d.b, j, j), CH('merged (D = dummy head)', out, out.map((_, k) => k + 1 < out.length ? k + 1 : -1), { cls: k => k === 0 ? 'pre' : '', ptrs: [{ n: 'tail', i: out.length - 1, c: 'p3' }] })];
    const vars = () => [['a', i < d.a.length ? d.a[i] : 'null'], ['b', j < d.b.length ? d.b[j] : 'null'], ['tail', out[out.length - 1]]], last = () => out.length === 1 ? 'the dummy D' : `node ${out[out.length - 1]}`;
    s(2, 'A dummy node in front of the result means the first real node is attached like every other one: no special case for the head.', show(), vars());
    while (i < d.a.length && j < d.b.length) { const ta = d.a[i] <= d.b[j]; const ask = { q: `a = ${d.a[i]}, b = ${d.b[j]}. Which node goes next?`, opts: ['a: it is smaller or equal', 'b: it is smaller'], ans: ta ? 0 : 1 };
      const to = last();
      if (ta) { out.push(d.a[i]); i++; s(4, `${d.a[i - 1]} ≤ ${d.b[j]}, so no node left is smaller than a’s ${d.a[i - 1]}. Attach it after ${to}. a and tail step forward.`, show(), vars(), { ask }); } else { out.push(d.b[j]); j++; s(5, `${d.b[j - 1]} < ${d.a[i]}, so no node left is smaller than b’s ${d.b[j - 1]}. Attach it after ${to}. b and tail step forward.`, show(), vars(), { ask }); } }
    const fromA = i < d.a.length, rest = fromA ? d.a.slice(i) : d.b.slice(j); out.push(...rest); i = d.a.length; j = d.b.length; s(8, rest.length ? `List ${fromA ? 'b' : 'a'} is empty. The rest of ${fromA ? 'a' : 'b'} is already sorted and linked, so one link attaches all of it: ${rest.join(' → ')}.` : 'Both lists are used up.', show(), []);
    s(9, `Return dummy.next, the first real node: ${out.slice(1).join(' → ') || 'null'}.`, show(), [], { end: true }); F.res = out.slice(1); return F; },
  check: d => F => JSON.stringify(F.res) === JSON.stringify(d.a.concat(d.b).sort((p, q) => p - q)) });
push({ topic: 'll', si: 2, id: 'nthend', name: 'Remove the n-th node from the end (gap pointers)', lc: 19,
  code: ['function removeNthFromEnd(head, n) {', '  const dummy = { next: head }; let fast = dummy, slow = dummy;', '  for (let i = 0; i <= n; i++) fast = fast.next;   // open a gap of n + 1', '  while (fast) { fast = fast.next; slow = slow.next; }', '  slow.next = slow.next.next;                       // slow is just before the target', '  return dummy.next;', '}'],
  presets: [{ a: [1, 2, 3, 4, 5], n: 2 }, { a: [1], n: 1 }, { a: [1, 2], n: 2 }], gen: () => { const a = R(2 + Math.floor(Math.random() * 5), 1, 9); return { a, n: 1 + Math.floor(Math.random() * a.length) }; },
  run(d) { const vals = ['D'].concat(d.a), F = [], s = rec(F), N = vals.length; let fast = 0, slow = 0; const nx = vals.map((_, k) => k + 1 < N ? k + 1 : -1);
    const show = () => [CH('list with a dummy head D', vals, nx.slice(), { ptrs: [{ n: 'slow', i: slow, c: 'p1' }].concat(fast < N ? [{ n: 'fast', i: fast, c: 'p2' }] : []) })];
    const at = k => k === 0 ? 'the dummy D' : k < N ? `node ${vals[k]}` : 'null, past the end', vars = () => [['n', d.n], ['slow', vals[slow]], ['fast', fast < N ? vals[fast] : 'null']];
    s(2, `Both pointers start at the dummy. First fast alone goes n + 1 = ${d.n + 1} steps ahead, and slow waits.`, show(), vars());
    for (let k = 0; k <= d.n; k++) { fast++; s(3, `Step ${k + 1} of ${d.n + 1}: fast goes to ${at(fast)}. slow waits on the dummy, so the gap is ${k + 1}.`, show(), vars().concat([['gap', k + 1]])); }
    while (fast < N) { const ask = { q: `The gap is ${d.n + 1}. fast is on ${at(fast)} and slow is on ${at(slow)}. What happens next?`, opts: ['Both move one step', 'Only fast moves, until it falls off the end', 'slow unlinks the node after it'], ans: 0 };
      fast++; slow++; s(4, `Both move one step: fast is on ${at(fast)}, and slow is on ${at(slow)}. The gap is still ${d.n + 1}.`, show(), vars(), { ask }); }
    const removed = vals[slow + 1], ask = { q: `fast has left the list, and slow is on ${at(slow)}. Which node is removed now?`, opts: [`The node right after slow, node ${removed}`, slow ? 'The node on which slow stands' : 'The dummy D', 'The last node of the list, whatever n is'], ans: 0 }; nx[slow] = nx[slow + 1]; s(5, `${slow ? `slow is on ${at(slow)}` : 'slow is still on the dummy D, so the head itself goes'}. slow.next = slow.next.next skips node ${removed}, node number ${d.n} from the end.`, [CH('list with a dummy head D', vals, nx, { cls: k => k === slow + 1 ? 'bad' : '', ptrs: [{ n: 'slow', i: slow, c: 'p1' }] })], vars().concat([['removed', removed]]), { ask });
    const out = []; let p = nx[0]; while (p !== -1) { out.push(vals[p]); p = nx[p]; } s(6, `Return dummy.next: ${out.join(' → ') || 'null, an empty list'}. One pass was enough.`, [CH('result', out.length ? out : ['∅'], out.length ? out.map((_, k) => k + 1 < out.length ? k + 1 : -1) : [-1])], [], { end: true }); F.res = out; return F; },
  check: d => F => { const ex = d.a.slice(); ex.splice(d.a.length - d.n, 1); return JSON.stringify(F.res) === JSON.stringify(ex); } });
// ---------- backtracking ----------
push({ topic: 'bt', si: 1, id: 'perm', name: 'Permutations (choose any unused)', lc: 46,
  code: ['function permute(a) {', '  const out = [], path = [], used = new Array(a.length).fill(false);', '  const go = () => {', '    if (path.length === a.length) { out.push([...path]); return; }', '    for (let i = 0; i < a.length; i++) {', '      if (used[i]) continue;', '      used[i] = true; path.push(a[i]);   // choose', '      go();                              // explore', '      path.pop(); used[i] = false;       // unchoose', '    }', '  };', '  go();', '  return out;', '}'],
  presets: [{ a: [1, 2, 3] }, { a: [5, 7] }, { a: [4] }], gen: () => ({ a: [...new Set(R(3, 1, 9))] }),
  run(d) { const a = d.a, F = [], s = rec(F), out = [], path = [], used = new Array(a.length).fill(false);
    const show = i => [A('a (violet = used in the current path)', a, { cls: k => k === i ? 'on' : used[k] ? 'sel' : '' }), L('path', path), L('results', out.map(x => `[${x.join(',')}]`))];
    const P = () => `[${path.join(', ')}]`, vars = i => [['place', path.length + 1], ['i', i]];
    s(2, `Each call fills one place with a number that is still free. ${a.length > 1 ? `That gives ${a.map((_, i) => a.length - i).join(' × ')} = ${[1, 1, 2, 6, 24][a.length]} orderings.` : 'With one number there is only one ordering.'}`, show(-1), [['n', a.length]]);
    const go = () => { if (path.length === a.length) { out.push([...path]); s(4, `${a.length > 1 ? `All ${a.length} places are` : 'The only place is'} filled. Save a copy of ${P()}.`, show(-1), [['results', out.length]]); return; }
      for (let i = 0; i < a.length; i++) { if (used[i]) continue;
        const was = path.length ? a.indexOf(path[path.length - 1]) : -1, before = P(), v = vars(i), back = i < was && was + 1 < a.length;
        used[i] = true; path.push(a[i]);
        s(7, `Put ${a[i]} in place ${path.length}: the path is ${P()}.${i < was ? ` Index ${i} is left of the last choice, and that is allowed here.` : ''}`, show(i), v, back ? { ask: { q: `The path is ${before}. Which number does the loop try first for the next place?`, right: `${a[i]}, because the loop starts at index 0 again`, wrong: [`${a[was + 1]}, because it comes after ${a[was]} in the array`, `${a[was]}, because it was used last`] } } : {});
        go(); path.pop(); used[i] = false;
        const more = a.some((_, k) => k > i && !used[k]);
        s(9, `Take ${a[i]} out of place ${path.length + 1}, so it is free again. The path is ${P()}. ${more ? 'The loop goes on with the next free number.' : 'No free number is left in this loop, so this call ends.'}`, show(i), v); } };
    go(); s(13, `${out.length === 1 ? 'Only 1 ordering is' : `All ${out.length} orderings are`} found, and none was built twice.`, show(-1), [['results', out.length]], { end: true }); F.res = out; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.permute(d.a)) });
push({ topic: 'bt', si: 3, id: 'subdup', name: 'Subsets II (skip duplicate siblings)', lc: 90,
  code: ['function subsetsWithDup(a) {', '  a.sort((x, y) => x - y); const out = [], path = [];', '  const go = start => {', '    out.push([...path]);                         // every node is a subset', '    for (let i = start; i < a.length; i++) {', '      if (i > start && a[i] === a[i - 1]) continue;   // same value, same branch', '      path.push(a[i]); go(i + 1); path.pop();', '    }', '  };', '  go(0);', '  return out;', '}'],
  presets: [{ a: [1, 2, 2] }, { a: [4, 4, 4, 1] }, { a: [5, 5] }], gen: () => ({ a: R(4, 1, 3) }),
  run(d) { const a = d.a.slice().sort((x, y) => x - y), F = [], s = rec(F), out = [], path = [];
    const show = (i, st) => [A('a (sorted)', a, { cls: k => k === i ? 'on' : st !== undefined && k < st ? 'out' : '' }), L('path', path), L('subsets', out.map(x => `[${x.join(',')}]`))];
    const P = () => `[${path.join(', ')}]`;
    s(2, `Sort: [${a.join(', ')}]. Equal values are neighbours now, so a repeated choice is easy to see.`, show(-1), [['n', a.length]]);
    const go = st => { out.push([...path]); s(4, `Every path is a subset. Save a copy of ${P()}. ${st < a.length ? `Now try to add a number from index ${st} on.` : 'No number is left to add.'}`, show(-1, st), [['start', st], ['subsets', out.length]]);
      for (let i = st; i < a.length; i++) { const vars = [['start', st], ['i', i]];
        if (i > st && a[i] === a[i - 1]) { s(6, `Index ${i} holds ${a[i]} again. This loop has already added ${a[i]} to ${P()}, so this copy could only repeat subsets. Skip it.`, show(i, st), vars); continue; }
        const twin = i > 0 && a[i] === a[i - 1], before = P(); path.push(a[i]);
        s(7, `Add a[${i}] = ${a[i]}: the path is ${P()}.${twin ? ` It equals a[${i - 1}], but it is the first choice of this loop, so it is a new subset.` : ''}`, show(i, st), vars, twin ? { ask: { q: `The path is ${before}. This loop starts at index ${i}, which holds another ${a[i]}. What happens?`, right: 'It is added: this loop has not tried it yet', wrong: ['It is skipped: it equals the value on its left', 'The loop stops: no new value is left'] } } : {});
        go(i + 1); path.pop(); s(7, `Back from the call. Remove a[${i}] = ${a[i]}, so the path is ${P()} again.`, show(i, st), vars); } };
    go(0); s(11, `${out.length} different subsets.${out.length < 2 ** a.length ? ` Without the skip there would be ${2 ** a.length}, and some of them would be equal.` : ' No value repeats here, so nothing was skipped.'}`, show(-1), [['subsets', out.length]], { end: true }); F.res = out; return F; },
  check: d => F => { const set = new Set(); const a = d.a.slice().sort((x, y) => x - y); for (let m = 0; m < 1 << a.length; m++) set.add(a.filter((_, i) => m >> i & 1).join(',')); return F.res.length === set.size && new Set(F.res.map(x => x.join(','))).size === set.size; } });
push({ topic: 'bt', si: 4, id: 'queens', name: 'N-Queens (constraint backtracking)', lc: 51,
  code: ['function solveNQueens(n) {', '  const cols = new Set(), d1 = new Set(), d2 = new Set(), qs = [], boards = [];', '  const place = r => {', "    if (r === n) { boards.push(qs.map(c => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1))); return; }", '    for (let c = 0; c < n; c++) {', '      if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;   // attacked', '      cols.add(c); d1.add(r - c); d2.add(r + c); qs.push(c);', '      place(r + 1);', '      cols.delete(c); d1.delete(r - c); d2.delete(r + c); qs.pop();', '    }', '  };', '  place(0);', '  return boards;', '}'],
  presets: [{ n: 4 }, { n: 1 }, { n: 3 }], gen: () => ({ n: 4 + Math.floor(Math.random() * 2) }),
  run(d) { const n = d.n, F = [], s = rec(F), cols = new Set(), d1 = new Set(), d2 = new Set(), qr = [], boards = []; let count = 0;
    const show = (r, c, bad) => [G('board', Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => ({ v: qr[i] === j ? '♛' : '', c: i === r && j === c ? (bad ? 'bad' : 'on') : qr[i] === j ? 'hit' : (cols.has(j) || d1.has(i - j) || d2.has(i + j)) && i >= qr.length ? 'out' : '' })))), L('solutions found', [String(count)])];
    const list = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1], cs = xs => `column${xs.length === 1 ? '' : 's'} ${list(xs)}`; let skips = 0;
    const squares = () => list(qr.map((c, r) => `(${r}, ${c})`));
    s(2, 'One queen goes in each row. Three sets remember the used columns and the used diagonals (r − c and r + c), so one look tells if a square is attacked. Attacked squares turn grey.', show(-1, -1), [['n', n]]);
    // One frame per queen placed or removed. Attacked columns get their own frame the first time and when a whole row is attacked.
    const place = r => { if (r === n) { count++; boards.push(qr.map(c => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1))); s(4, `${n === 1 ? 'The only queen is' : `All ${n} queens are`} placed: ${squares()}. Save this board as solution ${count}.`, show(-1, -1), [['r', r], ['solutions', count]]); return; }
      const free = [], bad = []; for (let c = 0; c < n; c++) (cols.has(c) || d1.has(r - c) || d2.has(r + c) ? bad : free).push(c);
      if (!free.length) { s(6, `Queens at ${squares()}: every column of row ${r} is attacked. No queen fits here, so this call ends without a board.`, show(r, bad[0], true), [['r', r], ['solutions', count]]); return; }
      const first = bad.filter(c => c < free[0]), own = first.length && !skips++;
      if (own) s(6, `With ${r === 1 ? 'a queen' : 'queens'} at ${squares()}, ${cs(first)} of row ${r} ${first.length > 1 ? 'are' : 'is'} attacked. Skip ${first.length > 1 ? 'them' : 'it'}.`, show(r, first[first.length - 1], true), [['r', r], ['solutions', count]], free.length > 1 ? { ask: { q: `Some squares of row ${r} are attacked. When can they become free?`, right: 'When an earlier queen is taken off', wrong: ['When the next queen is placed', 'Never, they are out for good'] } } : {});
      free.forEach((c, k) => { const jump = bad.filter(x => x < c && x > (k ? free[k - 1] : -1)), was = count;
        cols.add(c); d1.add(r - c); d2.add(r + c); qr[r] = c; s(7, `${jump.length && !(own && !k) ? `Skip ${cs(jump)}, attacked. ` : ''}${r ? `Row ${r}: (${r}, ${c}) is free with ${list(qr.slice(0, r).map((y, x) => `(${x}, ${y})`))}` : `Row 0 is empty, so (0, ${c}) is free`}. Place a queen and mark column ${c} and both diagonals.`, show(r, c), [['r', r], ['c', c], ['solutions', count]]);
        place(r + 1); cols.delete(c); d1.delete(r - c); d2.delete(r + c); qr.length = r;
        s(9, `Back in row ${r}${r ? ` with ${squares()}` : ''}. Take the queen off (${r}, ${c}) and delete its three marks. ${k + 1 < free.length ? `Column ${free[k + 1]} is the next free one.` : c < n - 1 ? 'The other columns are attacked, so this row is done.' : 'That was the last column, so this row is done.'}`, show(r, c), [['r', r], ['c', c], ['solutions', count]], r === n - 1 && count === 1 && was === 0 && n > 1 ? { ask: { q: 'The first board is saved. What does the search do now?', right: 'It takes queens off and looks for more boards', wrong: ['It stops, because one board is enough', 'It clears the board and starts again at (0, 0)'] } } : {}); }); };
    place(0); s(13, `${count} board${count === 1 ? '' : 's'} for n = ${n}.${count ? '' : ' Every start ended in a row with no free square, so the answer is an empty list.'}`, show(-1, -1), [['boards', count]], { end: true }); F.res = boards; return F; },
  check: d => F => { const n = d.n, safe = b => { const q = b.map(row => row.indexOf('Q')); return b.length === n && b.every(row => row.length === n && row.split('Q').length === 2) && q.every((c, r) => q.every((c2, r2) => r2 <= r || (c !== c2 && Math.abs(c - c2) !== r2 - r))); }; return F.res.length === ({ 1: 1, 2: 0, 3: 0, 4: 2, 5: 10, 6: 4 })[n] && new Set(F.res.map(b => b.join())).size === F.res.length && F.res.every(safe); } });
// ---------- trees ----------
// A random tree with 2 to n nodes and different values.
const randLv = n => { const vals = Array.from({ length: 21 }, (_, i) => i).sort(() => Math.random() - 0.5); let lv; do lv = randLevel(n, 0, 0); while (lv.length < 2); return lv.map(x => (x === null ? null : vals.pop())); };
const bstLv = () => { const vals = [...new Set(R(8, 1, 30))]; let root = null; const ins = (n, v) => n ? (v < n.v ? (n.l = ins(n.l, v), n) : (n.r = ins(n.r, v), n)) : { v, l: null, r: null }; vals.forEach(v => root = ins(root, v)); const out = [], q = [root]; while (q.length) { const x = q.shift(); out.push(x ? x.v : null); if (x) q.push(x.l, x.r); } while (out[out.length - 1] === null) out.pop(); return out; };
push({ topic: 'tree', si: 3, id: 'lca', name: 'Lowest common ancestor (return-value contract)', lc: 236,
  code: ['function lowestCommonAncestor(root, p, q) {', '  if (!root || root === p || root === q) return root;', '  const L = lowestCommonAncestor(root.left, p, q);', '  const R = lowestCommonAncestor(root.right, p, q);', '  if (L && R) return root;     // p and q are on different sides', '  return L || R;               // pass up whichever side found something', '}'],
  presets: [{ lv: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p: 3, q: 7 }, { lv: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p: 1, q: 8 }, { lv: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p: 1, q: 2 }], gen: () => { const lv = randLv(10), tr = buildTree(lv); const n = tr.nodes.length, p = Math.floor(Math.random() * n); return { lv, p, q: (p + 1 + Math.floor(Math.random() * (n - 1))) % n }; },
  run(d) { const tr = buildTree(d.lv), F = [], s = rec(F), ret = {}; const P = Math.min(d.p, tr.nodes.length - 1), Q = Math.min(d.q, tr.nodes.length - 1);
    const lab = i => ret[i] === undefined ? (i === P ? 'p' : i === Q ? 'q' : '') : ret[i] === -1 ? '→ null' : `→ ${tr.nodes[ret[i]].v}`;
    const show = cur => [TR('tree (label = what each call returns)', tr, i => i === cur ? 'on' : i === P || i === Q ? 'r2' : ret[i] !== undefined && ret[i] !== -1 ? 'sel' : '', lab)];
    const nm = i => i < 0 ? 'null' : `node ${tr.nodes[i].v}`;
    s(1, `p is ${nm(P)} and q is ${nm(Q)} (orange). Every call reports what it found in its subtree: p, q, or the node where they meet. It reports null if it found nothing.`, show(-1), [['p', tr.nodes[P].v], ['q', tr.nodes[Q].v]]);
    const go = i => { if (i < 0) return -1; const n = tr.nodes[i], v = n.v;
      if (i === P || i === Q) { ret[i] = i; s(2, `This is ${i === P ? 'p' : 'q'}, node ${v}. Return it at once. If the other node is below it, node ${v} is the answer anyway, so there is no need to search below it.`, show(i), [['root', v]]); return i; }
      const leaf = n.l < 0 && n.r < 0;
      if (!leaf) s(2, `Node ${v} is not p and not q. Ask its left side and then its right side what they found.`, show(i), [['root', v]]);
      const l = go(n.l), r = go(n.r), vars = [['root', v], ['L', l < 0 ? 'null' : tr.nodes[l].v], ['R', r < 0 ? 'null' : tr.nodes[r].v]], one = l >= 0 ? l : r;
      const own = `Node ${v} itself`, up = one >= 0 ? `The report from below: ${nm(one)}` : '', both = l >= 0 && r >= 0;
      const ask = one >= 0 ? { ask: { q: `At node ${v}, the left side reported ${nm(l)} and the right side reported ${nm(r)}. What does node ${v} return?`, right: both ? own : up, wrong: [both ? up : own, 'null'] } } : {};
      if (both) { ret[i] = i; s(5, `Both sides of node ${v} found something: ${nm(l)} on the left and ${nm(r)} on the right. So p and q split here. Return node ${v}: it is the answer.`, show(i), vars, ask); return i; }
      ret[i] = one; s(6, one >= 0 ? `Only the ${l >= 0 ? 'left' : 'right'} side of node ${v} found something. Pass ${nm(one)} up unchanged.` : leaf ? `Node ${v} is not p and not q, and it has no children. Return null.` : `Neither side of node ${v} found p or q. Return null.`, show(i), vars, ask); return one; };
    const res = go(tr.root), rt = tr.root; s(rt === P || rt === Q ? 2 : res === rt ? 5 : 6, `The first call returned node ${tr.nodes[res].v}, the lowest common ancestor. Each node was visited at most once, so the work is O(n).`, show(res), [['answer', tr.nodes[res].v]], { end: true }); F.res = res; F.tr = tr; F.P = P; F.Q = Q; return F; },
  check: d => F => { const tr = F.tr, par = {}; tr.nodes.forEach((n, i) => { if (n.l >= 0) par[n.l] = i; if (n.r >= 0) par[n.r] = i; }); const anc = x => { const s = []; while (x !== undefined) { s.push(x); x = par[x]; } return s; }; const ap = anc(F.P), aq = new Set(anc(F.Q)); return F.res === ap.find(x => aq.has(x)); } });
push({ topic: 'tree', si: 4, id: 'kth', name: 'K-th smallest in a BST (iterative inorder)', lc: 230,
  code: ['function kthSmallest(root, k) {', '  const st = []; let cur = root;', '  while (cur || st.length) {', '    while (cur) { st.push(cur); cur = cur.left; }   // go as far left as possible', '    cur = st.pop();                                 // next value in sorted order', '    if (--k === 0) return cur.val;', '    cur = cur.right;', '  }', '}'],
  presets: [{ lv: [5, 3, 6, 2, 4, null, null, 1], k: 3 }, { lv: [4, 2, 8, 1, 3, 6, 9, null, null, null, null, 5, 7], k: 5 }, { lv: [3, 1, 4, null, 2], k: 1 }], gen: () => { const lv = bstLv(); return { lv, k: 1 + Math.floor(Math.random() * lv.filter(x => x !== null).length) }; },
  run(d) { const tr = buildTree(d.lv), F = [], s = rec(F), st = [], seen = [], V = i => tr.nodes[i].v; let cur = tr.root, k = d.k;
    const show = c => [TR('BST', tr, i => i === c ? 'on' : seen.includes(i) ? 'pre' : st.includes(i) ? 'sel' : ''), L('stack (nodes that wait for their left side)', st.map(V), 'stack'), L('visited in order', seen.map(V))];
    s(2, `The order left, node, right visits a search tree from the smallest value to the largest. So visit number ${k} is the answer. The stack is empty, and cur is the root ${V(cur)}.`, show(-1), [['k', k]]);
    while (cur >= 0 || st.length) { while (cur >= 0) { const l = tr.nodes[cur].l; st.push(cur); s(4, `Push ${V(cur)}. ${l >= 0 ? `Smaller values are on its left, so go left to ${V(l)} first.` : 'It has no left child, so nothing smaller is waiting below it.'}`, show(cur), [['k', k], ['cur', V(cur)]]); cur = l; }
      cur = st.pop(); seen.push(cur); s(5, `Pop ${V(cur)}. All smaller values were visited before, so this is value number ${seen.length} in sorted order.`, show(cur), [['k', k], ['cur', V(cur)]]); k--;
      if (k === 0) { const rest = tr.nodes.length - seen.length; s(6, `k is now 0, so ${V(cur)} is the answer: value number ${d.k} in sorted order.${rest ? ` The walk stops early. ${rest} other node${rest === 1 ? ' was' : 's were'} never visited.` : ''}`, show(cur), [['k', 0], ['answer', V(cur)]], { end: true }); F.res = V(cur); return F; }
      const from = cur, r = tr.nodes[cur].r, opts = ['From the left end of its right side', 'From the top of the stack'], right = opts[r >= 0 ? 0 : 1]; cur = r;
      s(7, `k is now ${k}, not 0. ${r >= 0 ? `Node ${V(from)} has a right child, ${V(r)}. The next larger values are on that side, so go there.` : `Node ${V(from)} has no right child. The next larger value waits on top of the stack: ${V(st[st.length - 1])}.`}`, show(r), [['k', k], ['cur', r >= 0 ? V(r) : 'null']], { ask: { q: `Node ${V(from)} is visited, and it has ${r >= 0 ? `the right child ${V(r)}` : 'no right child'}. Where does the next larger value come from?`, right, wrong: [opts[r >= 0 ? 1 : 0], 'From the root of the tree again'] } }); } },
  check: d => F => F.res === d.lv.filter(x => x !== null).sort((p, q) => p - q)[d.k - 1] });
push({ topic: 'tree', si: 5, id: 'build', name: 'Construct a tree from preorder and inorder', lc: 105,
  code: ['function buildTree(pre, ino) {', '  const at = new Map(ino.map((v, i) => [v, i])); let p = 0;', '  const build = (lo, hi) => {                 // build from ino[lo..hi]', '    if (lo > hi) return null;', '    const root = { val: pre[p++] };           // preorder: the next value is the root', '    const m = at.get(root.val);               // inorder: left of m / right of m', '    root.left = build(lo, m - 1);', '    root.right = build(m + 1, hi);', '    return root;', '  };', '  return build(0, ino.length - 1);', '}'],
  presets: [{ pre: [3, 9, 20, 15, 7], ino: [9, 3, 15, 20, 7] }, { pre: [1, 2, 4, 5, 3, 6], ino: [4, 2, 5, 1, 3, 6] }, { pre: [1, 2, 3], ino: [1, 2, 3] }], gen: () => { const vals = [...new Set(R(7, 1, 20))]; let root = null; const ins = (n, v) => n ? (Math.random() < 0.5 ? (n.l = ins(n.l, v), n) : (n.r = ins(n.r, v), n)) : { v, l: null, r: null }; vals.forEach(v => root = ins(root, v)); const pre = [], ino = []; const po = n => { if (!n) return; pre.push(n.v); po(n.l); po(n.r); }; const io = n => { if (!n) return; io(n.l); ino.push(n.v); io(n.r); }; po(root); io(root); return { pre, ino }; },
  run(d) { const at = new Map(d.ino.map((v, i) => [v, i])), F = [], s = rec(F), nodes = []; let p = 0, root = -1, cur = -1;
    const tree = () => { const t = { nodes: nodes.map(n => ({ v: n.v, l: n.l, r: n.r })), root }; let k = 0; const lay = (x, dep) => { if (x < 0) return; lay(t.nodes[x].l, dep + 1); t.nodes[x].x = k++; t.nodes[x].y = dep; lay(t.nodes[x].r, dep + 1); }; if (root >= 0) lay(root, 0); return t; };
    const show = (lo, hi, m) => [A('preorder (p = the next unused value)', d.pre, { cls: i => i < p ? 'pre' : i === p ? 'on' : '', ptrs: p < d.pre.length ? [{ n: 'p', i: p, c: 'p1' }] : [] }), A('inorder (violet = range being built)', d.ino, { cls: i => i === m ? 'hit' : i >= lo && i <= hi ? 'sel' : '' }), TR('tree so far', tree(), i => i === cur ? 'on' : '')];
    const part = (lo, hi) => lo > hi ? 'nothing' : `[${d.ino.slice(lo, hi + 1).join(', ')}]`, val = i => i < 0 ? 'null' : nodes[i].v;
    s(2, `The map tells where each value stands in inorder. p = 0 is the next unused place of preorder. Preorder writes a root before its two sides.`, show(-1, -1), [['p', p]]);
    const build = (lo, hi, par, side) => { if (lo > hi) return -1; const v = d.pre[p], m = at.get(v);
      const wrong = [...new Set([[d.ino[lo], 'the first value of the range'], [d.ino[hi], 'the last value of the range'], [d.pre[d.pre.length - 1], 'the last preorder value']].filter((x, k, all) => x[0] !== v && all.findIndex(y => y[0] === x[0]) === k).map(x => `${x[0]}: ${x[1]}`))].slice(0, 2);
      const ask = lo < hi ? { ask: { q: `The range to build is ${part(lo, hi)}. Which value is its root?`, right: `${v}: the next unused preorder value`, wrong } } : {};
      nodes.push({ v, l: -1, r: -1 }); const id = nodes.length - 1; if (root < 0) root = id; else nodes[par][side] = id; p++; cur = id;
      const vars = () => [['lo', lo], ['hi', hi], ['m', m], ['p', p]];
      s(6, lo === hi ? `Take ${v}, the next unused preorder value. It is the only value of its range, so it is a leaf.` : `Take ${v}, the next unused preorder value: it is the root of ${part(lo, hi)}. In inorder it stands at index ${m}, so ${part(lo, m - 1)} is on its left and ${part(m + 1, hi)} on its right.`, show(lo, hi, m), vars(), ask);
      nodes[id].l = build(lo, m - 1, id, 'l'); cur = id;
      if (lo < m && m < hi) s(7, `The left side of ${v} is finished. It used up exactly its own preorder values. So p is now at the right place for the right side, ${part(m + 1, hi)}.`, show(m + 1, hi), vars());
      nodes[id].r = build(m + 1, hi, id, 'r'); cur = id;
      if (lo < hi) s(9, `Node ${v} is complete: left child ${val(nodes[id].l)}, right child ${val(nodes[id].r)}. ${id === root ? 'It is the root of the whole tree.' : 'Return it to its parent.'}`, show(lo, hi, m), vars());
      return id; };
    build(0, d.ino.length - 1); cur = -1; s(11, `Return the root ${val(root)}. Each of the ${nodes.length} values was the root of its part once, and the map found its place in one step. So the work is O(n).`, show(-1, -1), [['p', p]], { end: true });
    const pre2 = [], ino2 = []; const po = x => { if (x < 0) return; pre2.push(nodes[x].v); po(nodes[x].l); po(nodes[x].r); }; const io = x => { if (x < 0) return; io(nodes[x].l); ino2.push(nodes[x].v); io(nodes[x].r); }; po(root); io(root); F.res = [pre2, ino2]; return F; },
  check: d => F => JSON.stringify(F.res) === JSON.stringify([d.pre, d.ino]) });
return NEW;

})();
const NEW3 = (() => {
const NEW = []; const push = x => NEW.push(x);
class H { constructor(c) { this.a = []; this.c = c; } get size() { return this.a.length; } peek() { return this.a[0]; } push(x) { const a = this.a; a.push(x); let i = a.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (this.c(a[i], a[p]) >= 0) break; [a[i], a[p]] = [a[p], a[i]]; i = p; } } pop() { const a = this.a, t = a[0], l = a.pop(); if (a.length) { a[0] = l; let i = 0; for (;;) { const x = 2 * i + 1, y = x + 1; let m = i; if (x < a.length && this.c(a[x], a[m]) < 0) m = x; if (y < a.length && this.c(a[y], a[m]) < 0) m = y; if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; i = m; } } return t; } sorted() { return this.a.slice().sort(this.c); } }
// ---------- heaps ----------
push({ topic: 'heap', si: 2, id: 'median', name: 'Median of a stream (two heaps)', lc: 295,
  code: ['addNum(x) {', '  this.lo.push(x);                     // max-heap: the smaller half', '  this.hi.push(this.lo.pop());         // move the largest of lo across', '  if (this.hi.size > this.lo.size) this.lo.push(this.hi.pop());   // keep lo ≥ hi', '}', 'findMedian() {', '  return this.lo.size > this.hi.size ? this.lo.peek()', '       : (this.lo.peek() + this.hi.peek()) / 2;', '}'],
  presets: [{ xs: [5, 15, 1, 3, 8, 7] }, { xs: [2, 3, 4] }, { xs: [6, 6, -4, -4] }], gen: () => ({ xs: R(7, 0, 20) }),
  run(d) { const lo = new H((a, b) => b - a), hi = new H((a, b) => a - b), F = [], s = rec(F), med = [], fm = v => String(v).replace('-', '−'), many = n => `${n} value${n === 1 ? '' : 's'}`;
    const show = i => [A('stream', d.xs, { cls: k => k === i ? 'on' : k < i ? 'pre' : '' }), L('lo: max-heap of the smaller half (top on the right)', lo.sorted().reverse(), 'stack'), L('hi: min-heap of the larger half (top on the left)', hi.sorted(), 'queue'), L('medians after each insert', med)];
    const vars = x => (x === undefined ? [] : [['x', x]]).concat([['size of lo', lo.size], ['size of hi', hi.size]]);
    s(1, 'lo will hold the smaller half with its largest value on top. hi will hold the larger half with its smallest value on top. The middle is always at these two tops.', show(-1), vars());
    d.xs.forEach((x, i) => { lo.push(x); s(2, `Number ${i + 1} is ${fm(x)}. Push it into lo first. ${lo.size + hi.size === 1 ? 'It is the only value.' : `The largest value in lo is now ${fm(lo.peek())}.`}`, show(i), vars(x));
      const mv = lo.pop(); hi.push(mv); s(3, `Move the top of lo, ${fm(mv)}, to hi. ${mv === x ? `The new value ${fm(x)} is as large as any value of lo, so it may leave.` : `The new value ${fm(x)} is smaller, so it stays in lo.`}`, show(i), vars(x));
      if (hi.size > lo.size) { const n = hi.size, b = hi.pop(); lo.push(b); s(4, `hi has ${many(n)} and lo has ${lo.size - 1}. Move the smallest value of hi, ${fm(b)}, back to lo.`, show(i), vars(x)); }
      const one = lo.size > hi.size, m = one ? lo.peek() : (lo.peek() + hi.peek()) / 2, opts = ['It is the top of lo', 'It is the average of the two tops', 'It is the top of hi']; med.push(m);
      s(one ? 7 : 8, one ? `lo has ${many(lo.size)} and hi has ${hi.size}. The extra one is the middle: the median is the top of lo, ${fm(m)}.` : `Both heaps have ${many(lo.size)}, so there are two middle values. The median is (${fm(lo.peek())} + ${fm(hi.peek())}) ÷ 2 = ${fm(m)}.`, show(i), vars(x).concat([['median', m]]), hi.size && lo.peek() === hi.peek() ? {} : { ask: { q: `lo has ${many(lo.size)} with top ${fm(lo.peek())}. hi has ${hi.size ? `${many(hi.size)} with top ${fm(hi.peek())}` : 'none'}. How do you get the median?`, right: opts[one ? 0 : 1], wrong: hi.size ? opts.filter((_, k) => k !== (one ? 0 : 1)) : ['There is no median yet'] } }); });
    s(lo.size > hi.size ? 7 : 8, `All ${d.xs.length} numbers are read. The medians were ${med.map(fm).join(', ')}. Each insert took at most three pushes and two pops.`, show(d.xs.length), vars(), { end: true }); F.res = med; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.medianStream(d.xs)) });
push({ topic: 'heap', si: 3, id: 'kmerge', name: 'Merge k sorted lists (k-way merge)', lc: 23,
  code: ['function mergeKLists(lists) {', '  const h = new MinHeap((a, b) => a.val - b.val), out = [];', '  for (const node of lists) if (node) h.push(node);   // one head per list', '  while (h.size) {', '    const n = h.pop();                                 // smallest head overall', '    out.push(n.val);', '    if (n.next) h.push(n.next);                        // its successor joins', '  }', '  return out;', '}'],
  presets: [{ ls: [[1, 4, 5], [1, 3, 4], [2, 6]] }, { ls: [[2, 9], [3, 5, 7], [1], [4, 8]] }, { ls: [[], [5], [1, 3]] }], gen: () => ({ ls: Array.from({ length: 3 }, () => R(1 + Math.floor(Math.random() * 3), 0, 20).sort((p, q) => p - q)) }),
  run(d) { const h = new H((a, b) => a[0] - b[0] || a[1] - b[1]), F = [], s = rec(F), out = [], ptr = d.ls.map(() => 0);
    const show = () => [...d.ls.map((l, k) => A(`list ${k}${l.length ? '' : ' (empty)'}`, l, { cls: i => i < ptr[k] ? 'pre' : i === ptr[k] ? 'on' : '' })), L('heap (value, list), smallest first', h.sorted().map(([v, k]) => `(${v}, list ${k})`)), L('merged', out)];
    const vars = () => [['nodes in the heap', h.size], ['merged', out.length]], name = ([v, k]) => `${v} from list ${k}`;
    s(2, `Each list is sorted, so its smallest unused value is its front node. The heap holds only these front nodes: at most ${d.ls.length}, one per list.`, show(), vars());
    d.ls.forEach((l, k) => { if (l.length) h.push([l[0], k]); }); const none = d.ls.map((l, k) => l.length ? -1 : k).filter(k => k >= 0);
    s(3, `Push the front node of every list${h.size ? ': ' + h.sorted().map(name).join(', ') : ''}.${none.length ? ` ${none.length === 1 ? `List ${none[0]} is empty, so it has` : `Lists ${none.join(' and ')} are empty, so they have`} nothing to push.` : ''}`, show(), vars());
    while (h.size) { const all = h.sorted(), clear = all.length > 1 && all[0][0] < all[1][0], [v, k] = h.pop(); out.push(v); ptr[k]++;
      s(6, `${all.length === 1 ? 'Only one front node is left:' : `The front nodes hold ${all.map(e => e[0]).join(', ')}. The smallest is`} ${v}, from list ${k}. Pop it and join it behind the last node of the answer.`, show(), vars(), clear ? { ask: { q: `The front nodes are ${all.map(name).join(', ')}. Which one is next in the answer?`, right: name(all[0]), wrong: all.slice(1, 3).map(name) } } : {});
      const more = ptr[k] < d.ls[k].length; if (more) h.push([d.ls[k][ptr[k]], k]);
      s(7, more ? `The front node of list ${k} was used. Its next node, ${d.ls[k][ptr[k]]}, is the new front node, so it joins the heap.` : `List ${k} has no node left, so nothing joins. Nodes still in the heap: ${h.size}.`, show(), vars()); }
    s(9, out.length ? `The heap is empty, so all ${out.length} values are merged: ${out.join(', ')}.` : 'The heap was empty from the start, so the answer is an empty list.', show(), vars(), { end: true }); F.res = out; return F; },
  check: d => F => JSON.stringify(F.res) === JSON.stringify(d.ls.flat().sort((p, q) => p - q)) });
push({ topic: 'heap', si: 4, id: 'stones', name: 'Last stone weight (greedy by priority)', lc: 1046,
  code: ['function lastStoneWeight(stones) {', '  const h = new MaxHeap(); stones.forEach(x => h.push(x));', '  while (h.size > 1) {', '    const y = h.pop(), x = h.pop();       // the two heaviest', '    if (y !== x) h.push(y - x);', '  }', '  return h.size ? h.peek() : 0;', '}'],
  presets: [{ st: [2, 7, 4, 1, 8, 1] }, { st: [6, 3, 6, 3] }, { st: [1] }], gen: () => ({ st: R(6, 1, 12) }),
  run(d) { const h = new H((a, b) => b - a), F = [], s = rec(F), left = n => `${n === 0 ? 'No stone is' : n === 1 ? '1 stone is' : n + ' stones are'} left`; d.st.forEach(x => h.push(x));
    const show = (out = [], back) => { const rest = h.sorted(), at = back === undefined ? -1 : rest.indexOf(back); return [B('stones, heaviest first (blue = taken out, green = put back)', out.concat(rest), { cls: i => i < out.length ? 'on' : i - out.length === at ? 'best' : '' }), L('max-heap, heaviest first', rest)]; };
    s(2, 'Push all stones into a max-heap. Every round needs the two heaviest, and the heap keeps the heaviest on top.', show(), [['stones in the heap', h.size]]);
    while (h.size > 1) { const y = h.pop(), x = h.pop(), put = 'A stone that weighs the difference', no = 'Nothing: both stones vanish', ask = { ask: { q: `The two heaviest stones weigh ${y} and ${x}. What goes back into the heap?`, right: y === x ? no : put, wrong: [y === x ? put : no] } };
      s(4, `Take the two heaviest stones out of the heap: ${y} and ${x}.`, show([y, x]), [['y', y], ['x', x], ['stones in the heap', h.size]]);
      if (y !== x) h.push(y - x);
      s(5, y !== x ? `${x} vanishes, and ${y} loses that much weight. A stone of ${y} − ${x} = ${y - x} goes back. ${left(h.size)}.` : `Both weigh ${y}, so both vanish and nothing goes back. ${left(h.size)}.`, show([], y !== x ? y - x : undefined), [['y', y], ['x', x], ['stones in the heap', h.size]], ask); }
    const res = h.size ? h.peek() : 0; s(7, h.size ? `One stone is left. It weighs ${res}, so return ${res}.` : 'No stone is left, so return 0.', show(), [['answer', res]], { end: true }); F.res = res; return F; },
  check: d => F => { let a = d.st.slice(); while (a.length > 1) { a.sort((p, q) => q - p); const [y, x] = a.splice(0, 2); if (y !== x) a.push(y - x); } return F.res === (a[0] || 0); } });
// ---------- graphs ----------
const circ = n => Array.from({ length: n }, (_, i) => ({ x: 0.5 + 0.38 * Math.cos(2 * Math.PI * i / n - Math.PI / 2), y: 0.5 + 0.38 * Math.sin(2 * Math.PI * i / n - Math.PI / 2) }));
push({ topic: 'graph', si: 5, id: 'bipart', name: 'Is graph bipartite? (two-colouring with BFS)', lc: 785,
  code: ['function isBipartite(adj) {', '  const color = new Array(adj.length).fill(-1);', '  for (let s = 0; s < adj.length; s++) {', '    if (color[s] !== -1) continue; color[s] = 0;       // a new component', '    const q = [s]; let head = 0;', '    while (head < q.length) {', '      const u = q[head++];', '      for (const v of adj[u]) {', '        if (color[v] === -1) { color[v] = 1 - color[u]; q.push(v); }', '        else if (color[v] === color[u]) return false;   // an odd cycle', '      }', '    }', '  }', '  return true;', '}'],
  presets: [{ n: 6, e: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5]] }, { n: 5, e: [[0, 1], [1, 2], [2, 0], [3, 4]] }, { n: 6, e: [[1, 2], [2, 3], [3, 4], [4, 5], [5, 1]] }], gen: () => { const n = 6, e = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.random() < 0.3) e.push([i, j]); return { n, e }; },
  run(d) { const adj = Array.from({ length: d.n }, () => []); d.e.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); }); const color = new Array(d.n).fill(-1), pos = circ(d.n), F = [], s = rec(F), nm = c => c ? 'B' : 'A'; let q = [], head = 0;
    const show = (u, ev, bad) => [GR('graph (violet = colour A, green = colour B)', pos.map((p, i) => ({ id: i, v: i, x: p.x, y: p.y, c: i === u ? 'on' : color[i] === 0 ? 'sel' : color[i] === 1 ? 'hit' : '', lab: color[i] === -1 ? '' : nm(color[i]) })), d.e.map(([a, b]) => ({ a, b, c: ev && ((ev[0] === a && ev[1] === b) || (ev[0] === b && ev[1] === a)) ? (bad ? 'bad' : 'on') : '' }))), L('queue', q.slice(head), 'queue')];
    s(2, 'No node has a colour yet. The code writes 0 and 1; the picture shows them as A and B. The two ends of every edge must get different colours.', show(-1), [['nodes', d.n]]);
    for (let st = 0; st < d.n; st++) { if (color[st] !== -1) continue; color[st] = 0; q = [st]; head = 0; s(5, `Node ${st} has no colour, so no earlier search reached it. A new piece starts here: give ${st} colour A and put it in the queue.`, show(st), [['start', st]]);
      while (head < q.length) { const u = q[head++]; for (const v of adj[u]) { const mine = nm(color[u]), opp = nm(1 - color[u]), vars = [['u', u], ['v', v], ['colour of u', mine]];
          const opts = [`It gets colour ${opp}`, 'Nothing: the colours differ', 'Return false: the colours are equal'], k = color[v] === -1 ? 0 : color[v] !== color[u] ? 1 : 2;
          const ask = { ask: { q: `Node ${u} has colour ${mine}. Its neighbour ${v} has ${k === 0 ? 'no colour yet' : 'colour ' + nm(color[v])}. What happens?`, right: opts[k], wrong: opts.filter((_, i) => i !== k) } };
          if (k === 0) { color[v] = 1 - color[u]; q.push(v); s(9, `${v} is a neighbour of ${u}, which has ${mine}. So ${v} is forced to be ${opp}. It joins the queue.`, show(u, [u, v]), vars, ask); }
          else if (k === 1) s(10, `Edge ${u}–${v}, seen from ${u}: ${u} has ${mine} and ${v} already has ${opp}. They differ, so this edge is fine.`, show(u, [u, v]), vars, ask);
          else { s(10, `${u} and ${v} share an edge, and both were forced to be ${mine}. So the edge lies on a cycle of odd length, and no split exists. Return false.`, show(u, [u, v], true), vars.concat([['answer', false]]), Object.assign({ end: true }, ask)); F.res = false; return F; } } } }
    q = []; head = 0; s(14, 'Every node has a colour and no edge joins two equal colours. Return true.', show(-1), [['answer', true]], { end: true }); F.res = true; return F; },
  check: d => F => { const n = d.n; for (let m = 0; m < 1 << n; m++) if (d.e.every(([a, b]) => ((m >> a) & 1) !== ((m >> b) & 1))) return F.res === true; return F.res === false; } });
// ---------- greedy ----------
push({ topic: 'greedy', si: 2, id: 'cookies', name: 'Assign cookies (exchange argument)', lc: 455,
  code: ['function findContentChildren(g, s) {', '  g.sort((a, b) => a - b); s.sort((a, b) => a - b);', '  let i = 0;                                   // next child to satisfy', '  for (const size of s)', '    if (i < g.length && size >= g[i]) i++;     // the smallest cookie that works', '  return i;', '}'],
  presets: [{ g: [5, 2, 7, 3], s: [4, 1, 6, 2, 4] }, { g: [3, 6], s: [2, 1] }, { g: [2, 1], s: [3, 1, 5, 2] }], gen: () => ({ g: R(5, 1, 8), s: R(5, 1, 8) }),
  run(d) { const g = d.g.slice().sort((a, b) => a - b), c = d.s.slice().sort((a, b) => a - b), F = [], s = rec(F); let i = 0;
    const show = j => [A('greed of the children (sorted)', g, { cls: k => k < i ? 'hit' : k === i ? 'on' : '', ptrs: i < g.length ? [{ n: 'i', i, c: 'p1' }] : [] }), A('cookie sizes (sorted)', c, { cls: k => k === j ? 'on' : k < j ? 'pre' : '' })];
    s(2, 'Sort both lists. Start with the least greedy child and the smallest cookie. A child should get the smallest cookie that is big enough, so that the big ones stay free.', show(-1), [['i', i]]);
    c.forEach((size, j) => { const left = i < g.length, ok = left && size >= g[i], kinds = ['Give it to this child', 'Drop this cookie', 'Drop this child'];
      const ask = left ? { ask: { q: `The cookie has size ${size}. The child in turn has greed ${g[i]}. What happens?`, right: kinds[ok ? 0 : 1], wrong: kinds.filter((_, x) => x !== (ok ? 0 : 1)) } } : {};
      if (ok) { i++; s(5, `Cookie ${j} has size ${size}, enough for greed ${g[i - 1]}. Give it away: ${i} happy ${i === 1 ? "child" : "children"} so far.`, show(j), [['size', size], ['i', i]], ask); }
      else s(5, left ? `Cookie ${j} has size ${size}, too small for greed ${g[i]}. All other children left want at least as much, so drop the cookie.` : `Every child is happy already, so cookie ${j} (size ${size}) stays unused.`, show(j), [['size', size], ['i', i]], ask); });
    s(6, `All cookies are checked. ${i} of ${g.length} children ${i === 1 ? "is" : "are"} happy, so return ${i}.`, show(c.length), [['answer', i]], { end: true }); F.res = i; return F; },
  check: d => F => { const g = d.g.slice().sort((a, b) => a - b), c = d.s.slice().sort((a, b) => a - b); let best = 0; const used = new Array(c.length).fill(false); const go = (k, cnt) => { if (k === g.length) { best = Math.max(best, cnt); return; } go(k + 1, cnt); for (let j = 0; j < c.length; j++) if (!used[j] && c[j] >= g[k]) { used[j] = true; go(k + 1, cnt + 1); used[j] = false; } }; go(0, 0); return F.res === best; } });
push({ topic: 'greedy', si: 3, id: 'candy', name: 'Candy (two passes)', lc: 135,
  code: ['function candy(r) {', '  const c = new Array(r.length).fill(1);', '  for (let i = 1; i < r.length; i++)              // left neighbour rule', '    if (r[i] > r[i - 1]) c[i] = c[i - 1] + 1;', '  for (let i = r.length - 2; i >= 0; i--)         // right neighbour rule', '    if (r[i] > r[i + 1]) c[i] = Math.max(c[i], c[i + 1] + 1);', '  return c.reduce((a, b) => a + b, 0);', '}'],
  presets: [{ r: [2, 4, 6, 5, 5, 1] }, { r: [5, 4, 3, 2] }, { r: [3, 3, 3] }], gen: () => ({ r: R(7, 0, 5) }),
  run(d) { const r = d.r, n = r.length, c = new Array(n).fill(1), F = [], s = rec(F), y = k => `${k} ${k === 1 ? "candy" : "candies"}`;
    const show = (i, j) => [B('ratings', r, { cls: k => k === i ? 'on' : k === j ? 'sel' : '', ptrs: i >= 0 ? [{ n: 'i', i, c: 'p1' }] : [] }), A('candies', c, { cls: k => k === i ? 'on' : k === j ? 'sel' : '' })];
    s(2, 'Every child gets 1 candy. A higher rating than a neighbour needs more candies than that neighbour. The left neighbour gets the first pass, the right neighbour the second.', show(-1), [['children', n]]);
    for (let i = 1; i < n; i++) { const up = r[i] > r[i - 1], was = c[i - 1], ask = { ask: { q: `Left rule: child ${i} has rating ${r[i]}. The child before has rating ${r[i - 1]} and ${y(was)}. How many for child ${i}?`, right: up ? `${was + 1}: one more than the left neighbour` : '1: the left rule asks for nothing', wrong: [up ? '1: the left rule asks for nothing' : `${was + 1}: one more than the left neighbour`] } }; if (up) c[i] = was + 1;
      s(4, up ? `Left rule: ${r[i]} > ${r[i - 1]}, so child ${i} needs one more than child ${i - 1}: ${was} + 1 = ${c[i]}.` : `Left rule: ${r[i]} is not above ${r[i - 1]}, so child ${i} owes nothing to child ${i - 1} and stays at 1.`, show(i, i - 1), [['i', i], ['c[i]', c[i]]], ask); }
    for (let i = n - 2; i >= 0; i--) { const up = r[i] > r[i + 1], old = c[i], need = c[i + 1] + 1, ask = up ? { ask: { q: `Right rule: child ${i} has ${y(old)}, and the child after it has a lower rating and ${y(need - 1)}. What now?`, right: old >= need ? `Keep ${old}: it is already enough` : `Raise to ${need}: one more than the right neighbour`, wrong: [old >= need ? `Raise to ${old + 1}: the count must grow in this pass` : `Keep ${old}: it is already enough`] } } : {}; if (up) c[i] = Math.max(old, need);
      s(6, up ? `Right rule: ${r[i]} > ${r[i + 1]}, so child ${i} needs at least ${need}. It has ${old}. The larger number is ${c[i]}.` : `Right rule: ${r[i]} is not above ${r[i + 1]}, so child ${i} keeps its ${y(old)}.`, show(i, i + 1), [['i', i], ['c[i]', c[i]]], ask); }
    const res = c.reduce((a, b) => a + b, 0); s(7, `Both rules hold and no count is higher than a rule demands. The sum is ${c.join(" + ")} = ${res}.`, show(-1), [['answer', res]], { end: true }); F.res = res; return F; },
  check: d => F => { const n = d.r.length, c = new Array(n).fill(1); let ch = true; while (ch) { ch = false; for (let i = 0; i < n; i++) { if (i > 0 && d.r[i] > d.r[i - 1] && c[i] <= c[i - 1]) { c[i] = c[i - 1] + 1; ch = true; } if (i < n - 1 && d.r[i] > d.r[i + 1] && c[i] <= c[i + 1]) { c[i] = c[i + 1] + 1; ch = true; } } } return F.res === c.reduce((a, b) => a + b, 0); } });
// ---------- dp ----------
push({ topic: 'dp', si: 3, id: 'lis', name: 'Longest increasing subsequence (tails + binary search)', lc: 300,
  code: ['function lengthOfLIS(nums) {', '  const tails = [];                    // tails[k] = smallest last value for length k + 1', '  for (const x of nums) {', '    let lo = 0, hi = tails.length;', '    while (lo < hi) { const m = (lo + hi) >> 1; if (tails[m] < x) lo = m + 1; else hi = m; }', '    tails[lo] = x;                     // extend, or lower an existing tail', '  }', '  return tails.length;', '}'],
  presets: [{ a: [4, 9, 12, 5, 7, 8, 2] }, { a: [0, 1, 0, 3, 2, 3] }, { a: [7, 7, 7] }], gen: () => ({ a: R(9, 0, 20) }),
  run(d) { const a = d.a, tails = [], F = [], s = rec(F);
    const show = (i, pos) => [A('nums', a, { cls: k => k === i ? 'on' : k < i ? 'pre' : '' }), A('tails', tails.length ? tails : ['·'], { cls: k => k === pos ? 'hit' : k < pos ? 'sel' : '', ptrs: pos === undefined ? [] : [{ n: 'lo', i: pos, c: 'p1' }] })];
    s(2, 'tails[k] will hold the smallest last value of an increasing subsequence of length k + 1. No value is read yet, so the list is empty.', show(-1), [['length', 0]]);
    a.forEach((x, i) => { let lo = 0, hi = tails.length; while (lo < hi) { const m = (lo + hi) >> 1; if (tails[m] < x) lo = m + 1; else hi = m; } const ext = lo === tails.length, old = tails[lo], size = tails.length, prev = tails[lo - 1]; tails[lo] = x;
      const opts = ['It is added at the end', 'It takes the place of a tail', 'It is dropped'], right = old === x ? 'It is written over an equal tail' : opts[ext ? 0 : 1];
      s(6, !size ? `tails is empty. ${x} alone has length 1, so tails[0] = ${x}.` : ext ? `Every tail is smaller than ${x}. So ${x} can follow the ${prev} and end a subsequence of length ${lo + 1}. The list grows.` : old === x ? `The first tail that is not smaller than ${x} is ${x} itself, at index ${lo}. Writing ${x} there changes nothing: equal values do not increase.` : `The first tail that is not smaller than ${x} is ${old}, at index ${lo}. ${lo ? `${x} can follow the ${prev} before it, so length ${lo + 1}` : 'Length 1'} can now end with ${x} in place of ${old}. A smaller end is easier to extend.`, show(i, lo), [['x', x], ['lo', lo], ['length', tails.length]], i && i !== 3 ? { ask: { q: `x = ${x} and tails = [${(ext ? tails.slice(0, -1) : tails.map((v, k) => k === lo ? old : v)).join(', ')}]. What happens to ${x}?`, right, wrong: old === x ? [opts[0]] : opts.filter(o => o !== right) } } : {}); });
    s(8, `tails has ${tails.length} place${tails.length === 1 ? '' : 's'}, so the longest length is ${tails.length}. Only the size is the answer: the values in tails may come from different subsequences.`, show(a.length), [['answer', tails.length]], { end: true }); F.res = tails.length; return F; },
  check: (d, F, T) => F.res === T.lis(d.a) });
push({ topic: 'dp', si: 5, id: 'minpath', name: 'Minimum path sum (grid DP)', lc: 64,
  code: ['function minPathSum(grid) {', '  const R = grid.length, C = grid[0].length, dp = [];', '  for (let i = 0; i < R; i++) {', '    dp.push([]);', '    for (let j = 0; j < C; j++) {', '      const up = i ? dp[i - 1][j] : Infinity, left = j ? dp[i][j - 1] : Infinity;', '      dp[i][j] = grid[i][j] + (i || j ? Math.min(up, left) : 0);   // you arrive from above or the left', '    }', '  }', '  return dp[R - 1][C - 1];', '}'],
  presets: [{ g: [[1, 3, 1], [1, 5, 1], [4, 2, 1]] }, { g: [[1, 1, 9], [2, 9, 9], [2, 1, 1]] }, { g: [[1, 2, 3]] }], gen: () => ({ g: Array.from({ length: 3 + Math.floor(Math.random() * 2) }, () => R(4, 0, 9)) }),
  run(d) { const g = d.g, Rn = g.length, Cn = g[0].length, dp = g.map(r => r.map(() => '')), F = [], s = rec(F), has = (l, i, j) => l && l.some(([a, b]) => a === i && b === j);
    const show = (ci, cj, src, path) => [G('grid costs', g.map((row, i) => row.map((v, j) => ({ v, c: has(path, i, j) ? 'hit' : i === ci && j === cj ? 'on' : '' })))), G('dp[i][j] = cheapest cost to reach (i, j)', dp.map((row, i) => row.map((v, j) => ({ v, c: i === ci && j === cj ? 'on' : has(src, i, j) ? 'sel' : '' }))))];
    s(2, 'You can only move right or down, so the last step into a cell comes from above or from the left. Row by row, both of those cells are ready in time.', show(-1, -1), [['R', Rn], ['C', Cn]]);
    for (let i = 0; i < Rn; i++) for (let j = 0; j < Cn; j++) { const c = g[i][j], up = i ? dp[i - 1][j] : Infinity, left = j ? dp[i][j - 1] : Infinity, low = Math.min(up, left); dp[i][j] = c + (i || j ? low : 0);
      const v = dp[i][j], wrong = i && j ? [c + Math.max(up, left), low, c + up + left, v + 1].filter((w, k, l) => w !== v && l.indexOf(w) === k).slice(0, 2).map(String) : [];
      const note = !i && !j ? `The start cell has no neighbour to come from. It costs only its own ${c}.` : !i ? `Cell (0, ${j}) is in the first row, so you can only come from the left: ${left}. Add its own cost: ${left} + ${c} = ${v}.` : !j ? `Cell (${i}, 0) is in the first column, so you can only come from above: ${up}. Add its own cost: ${up} + ${c} = ${v}.` : `Cell (${i}, ${j}) costs ${c}. Coming from above costs ${up}, from the left ${left}. ${up === left ? 'Both cost the same' : up < left ? 'Above is cheaper' : 'Left is cheaper'}: ${low} + ${c} = ${v}.`;
      s(7, note, show(i, j, [[i - 1, j], [i, j - 1]]), [['i', i], ['j', j], ['up', up === Infinity ? '∞' : up], ['left', left === Infinity ? '∞' : left]], i && j && i + j > 2 ? { ask: { q: `Cell (${i}, ${j}) costs ${c}. The best cost above is ${up}, on the left ${left}. What is dp[${i}][${j}]?`, right: String(v), wrong } } : {}); }
    const path = [[Rn - 1, Cn - 1]]; while (path[0][0] || path[0][1]) { const [i, j] = path[0]; path.unshift(!j || (i && dp[i - 1][j] <= dp[i][j - 1]) ? [i - 1, j] : [i, j - 1]); }
    s(10, `The bottom right cell holds ${dp[Rn - 1][Cn - 1]}, the smallest sum. One such path costs ${path.map(([i, j]) => g[i][j]).join(' + ')}.`, show(Rn - 1, Cn - 1, null, path), [['answer', dp[Rn - 1][Cn - 1]]], { end: true }); F.res = dp[Rn - 1][Cn - 1]; return F; },
  check: d => F => { const go = (i, j) => i === d.g.length - 1 && j === d.g[0].length - 1 ? d.g[i][j] : d.g[i][j] + Math.min(i + 1 < d.g.length ? go(i + 1, j) : Infinity, j + 1 < d.g[0].length ? go(i, j + 1) : Infinity); return F.res === go(0, 0); } });
push({ topic: 'dp', si: 6, id: 'cooldown', name: 'Stock with cooldown (state machine DP)', lc: 309,
  code: ['function maxProfit(prices) {', '  let hold = -Infinity, sold = 0, rest = 0;   // best profit in each state', '  for (const x of prices) {', '    const h = Math.max(hold, rest - x);        // keep holding, or buy after resting', '    const s = hold + x;                        // sell today', '    const r = Math.max(rest, sold);            // rest; a sale forces one rest day', '    [hold, sold, rest] = [h, s, r];', '  }', '  return Math.max(sold, rest);', '}'],
  presets: [{ p: [1, 2, 3, 0, 2] }, { p: [6, 1, 3, 2, 4, 7] }, { p: [1] }], gen: () => ({ p: R(7, 0, 9) }),
  run(d) { const p = d.p, F = [], s = rec(F), H = [], S = [], Rr = []; let hold = -Infinity, sold = 0, rest = 0; const fm = v => v === -Infinity ? '−∞' : v < 0 ? '−' + -v : String(v);
    const show = i => [B('prices', p, { cls: k => k === i ? 'on' : k < i ? 'pre' : '', ptrs: i >= 0 ? [{ n: 'x', i, c: 'p1' }] : [] }), G('best profit by state at the end of each day', [H, S, Rr].map(r => r.map((v, k) => ({ v: fm(v), c: k === i ? 'on' : k === i - 1 ? 'sel' : '' }))), { rh: ['hold', 'sold', 'rest'], ch: p.map((_, k) => `day ${k}`) })];
    s(2, 'Three states: hold = you own a share, sold = you sold today, rest = you own nothing and may buy. Before day 0 you own nothing, so hold is −∞: not possible yet.', show(-1), [['hold', '−∞'], ['sold', 0], ['rest', 0]]);
    p.forEach((x, i) => { const h = Math.max(hold, rest - x), sv = hold + x, r = Math.max(rest, sold), cand = rest - x, right = `hold ${fm(h)}, sold ${fm(sv)}, rest ${fm(r)}`;
      const wrong = [`hold ${fm(Math.max(hold, sold - x))}, sold ${fm(sv)}, rest ${fm(r)}`, `hold ${fm(h)}, sold ${fm(h + x)}, rest ${fm(r)}`, `hold ${fm(h)}, sold ${fm(sv)}, rest ${fm(Math.max(rest, sv))}`, `hold ${fm(h)}, sold ${fm(sv)}, rest ${fm(r + 1)}`, `hold ${fm(h)}, sold ${fm(sv + 1)}, rest ${fm(r)}`].filter((w, k, l) => w !== right && l.indexOf(w) === k).slice(0, 2);
      const note = `Day ${i}, price ${x}. hold: ${hold === -Infinity ? `buy, ${fm(rest)} − ${x} = ${fm(h)}` : `keep ${fm(hold)} or buy for ${fm(rest)} − ${x} = ${fm(cand)}, so ${fm(h)}`}. sold: ${hold === -Infinity ? 'no share to sell, so −∞' : `${fm(hold)} + ${x} = ${fm(sv)}`}. rest: ${!i ? 'no sale yet, so 0' : sold === -Infinity ? `no sale yesterday, so ${fm(r)}` : `the larger of ${fm(rest)} and yesterday’s sold ${fm(sold)}, so ${fm(r)}`}.`;
      const ask = i && i !== 2 ? { ask: { q: `Day ${i}, price ${x}. Yesterday: hold ${fm(hold)}, sold ${fm(sold)}, rest ${fm(rest)}. What are the new values?`, right, wrong } } : {};
      [hold, sold, rest] = [h, sv, r]; H.push(h); S.push(sv); Rr.push(r); s(7, note, show(i), [['x', x], ['hold', fm(hold)], ['sold', fm(sold)], ['rest', fm(rest)]], ask); });
    const res = Math.max(sold, rest); s(9, `After the last day, sold is ${fm(sold)} and rest is ${fm(rest)}. The larger one is the answer: ${res}. hold is left out, because an unsold share has only cost money.`, show(-1), [['answer', res]], { end: true }); F.res = res; return F; },
  check: d => F => { const memo = new Map(); const go = (i, st) => { if (i >= d.p.length) return 0; const k = i * 3 + st; if (memo.has(k)) return memo.get(k); let v; if (st === 0) v = Math.max(go(i + 1, 0), go(i + 1, 1) - d.p[i]); else v = Math.max(go(i + 1, 1), go(i + 2, 0) + d.p[i]); memo.set(k, v); return v; }; return F.res === go(0, 0); } });
// ---------- tries ----------
function trieShow(nodes, path, bad, label) { const nn = nodes.map(x => ({ v: x.ch, kids: Object.keys(x.kids).sort().map(c => x.kids[c]) })); let k = 0; const pos = []; const lay = (i, dep) => { const ks = nn[i].kids; if (!ks.length) { pos[i] = { x: k++, y: dep }; return; } ks.forEach(c => lay(c, dep + 1)); pos[i] = { x: (pos[ks[0]].x + pos[ks[ks.length - 1]].x) / 2, y: dep }; }; lay(0, 0);
  return { t: 'tree', label, nodes: nn.map((x, i) => ({ id: i, v: x.v, x: pos[i].x, y: pos[i].y, c: path && path.includes(i) ? (bad ? 'bad' : 'on') : nodes[i].end ? 'hit' : '', lab: '' })), edges: nn.flatMap((x, i) => x.kids.map(c => [i, c])) }; }
push({ topic: 'trie', si: 2, id: 'suggest', name: 'Search suggestions (prefix collection)', lc: 1268,
  code: ['function suggestedProducts(products, word) {', '  const root = buildTrie(products), out = []; let node = root;', '  for (const c of word) {', '    node = node && node[c];                   // walk one level per typed letter', '    out.push(node ? firstThree(node) : []);   // DFS in letter order, stop at 3', '  }', '  return out;', '}'],
  presets: [{ p: ['mobile', 'mouse', 'moneypot', 'monitor', 'mousepad'], w: 'mouse' }, { p: ['bags', 'baggage', 'banner', 'box', 'cloths'], w: 'bags' }, { p: ['cat', 'car'], w: 'cow' }], gen: () => ({ p: [...new Set(Array.from({ length: 5 }, () => R(2 + Math.floor(Math.random() * 3), 0, 2).map(x => 'abc'[x]).join('')))], w: R(3, 0, 2).map(x => 'abc'[x]).join('') }),
  run(d) { const nodes = [{ ch: '·', kids: {}, end: false, word: null }], F = [], s = rec(F), out = [];
    for (const w of d.p) { let c = 0; for (const ch of w) { if (!nodes[c].kids[ch]) { nodes.push({ ch, kids: {}, end: false }); nodes[c].kids[ch] = nodes.length - 1; } c = nodes[c].kids[ch]; } nodes[c].end = true; nodes[c].word = w; }
    const collect = i => { const res = []; const dfs = x => { if (res.length === 3) return; if (nodes[x].end) res.push(nodes[x].word); for (const ch of Object.keys(nodes[x].kids).sort()) { if (res.length === 3) return; dfs(nodes[x].kids[ch]); } }; dfs(i); return res; };
    const show = (path, bad) => [trieShow(nodes, path, bad, 'trie of products (green = end of a word)'), L('suggestions per prefix', out.map((x, i) => `"${d.w.slice(0, i + 1)}": ${x.join(', ') || '—'}`))];
    s(2, `Put all ${d.p.length} products into one trie. All products with the same beginning are now below the same node.`, show([0]), [['products', d.p.length]]);
    let cur = 0; const path = [0]; for (let i = 0; i < d.w.length; i++) { const was = cur, pre = d.w.slice(0, i + 1), vars = [['typed', pre], ['i', i]]; cur = cur >= 0 && nodes[cur].kids[d.w[i]] !== undefined ? nodes[cur].kids[d.w[i]] : -1; if (cur >= 0) path.push(cur);
      const got = cur >= 0 ? collect(cur) : [], all = new Set(d.p.filter(x => x.startsWith(pre))).size;
      s(4, cur >= 0 ? `"${d.w[i]}" is typed. Go one step down, to the node for "${pre}".` : was >= 0 ? `"${d.w[i]}" is typed, but there is no child "${d.w[i]}". No product starts with "${pre}", so node becomes empty.` : `"${d.w[i]}" is typed. The node is already empty and stays empty.`, show(path.slice(), cur < 0), vars, cur < 0 && was >= 0 && i < d.w.length - 1 ? { ask: { q: `No product starts with "${pre}". What do the letters after it get?`, right: 'An empty list each', wrong: ['The last list that was not empty', 'New lists: the walk starts again at the root'] } } : {});
      out.push(got);
      s(5, cur >= 0 ? `${all > 3 ? `${all} products start with "${pre}". The DFS goes in letter order and stops at three` : `The DFS below "${pre}" finds ${got.length === 1 ? '1 word' : got.length + ' words'}`}: ${got.join(', ')}.` : `There is no node for "${pre}", so add an empty list.`, show(path.slice(), cur < 0), vars, got.length > 1 && got[1].startsWith(got[0]) ? { ask: { q: `Below "${pre}" are "${got[0]}" and "${got[1]}". Which one does the DFS meet first?`, right: 'The shorter one: its node is on the way to the other', wrong: ['The longer one: the DFS goes to the bottom first', 'Either one: a DFS has no fixed order'] } } : {}); }
    s(7, `Return ${out.length} lists, one for each typed letter. ${cur >= 0 ? 'Every letter cost one step down and one short DFS.' : 'After the walk left the trie, a letter cost no search at all.'}`, show(), [['lists', out.length]], { end: true }); F.res = out; return F; },
  check: d => F => { const ps = d.p.slice().sort(); return JSON.stringify(F.res) === JSON.stringify(d.w.split('').map((_, i) => [...new Set(ps.filter(x => x.startsWith(d.w.slice(0, i + 1))))].slice(0, 3))); } });
push({ topic: 'trie', si: 1, id: 'wsearch2', name: 'Word search II (trie plus DFS)', lc: 212,
  code: ['function findWords(board, words) {', '  const root = buildTrie(words), out = [];', '  const dfs = (i, j, node) => {', '    const c = board[i]?.[j], next = node[c];', '    if (!next) return;                          // no word has this prefix: prune', '    if (next.word) { out.push(next.word); next.word = null; }   // found, report once', '    board[i][j] = "#";                          // mark visited', '    for (const [a, b] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) dfs(a, b, next);', '    board[i][j] = c;                            // restore', '  };', '  for (let i = 0; i < board.length; i++) for (let j = 0; j < board[0].length; j++) dfs(i, j, root);', '  return out;', '}'],
  presets: [{ b: ['oaan', 'etae', 'ihkr'], w: ['oath', 'pea', 'eat', 'rain'] }, { b: ['ab', 'dc'], w: ['ab', 'abc', 'abcd', 'cb'] }, { b: ['ab'], w: ['aba', 'ba'] }], gen: () => ({ b: Array.from({ length: 3 }, () => R(3, 0, 2).map(x => 'abc'[x]).join('')), w: [...new Set(Array.from({ length: 4 }, () => R(2 + Math.floor(Math.random() * 2), 0, 2).map(x => 'abc'[x]).join('')))] }),
  run(d) { const bd = d.b.map(r => r.split('')), Rn = bd.length, Cn = bd[0].length, nodes = [{ ch: '·', kids: {}, end: false, word: null }], F = [], s = rec(F), out = [];
    for (const w of d.w) { let c = 0; for (const ch of w) { if (!nodes[c].kids[ch]) { nodes.push({ ch, kids: {}, end: false, word: null }); nodes[c].kids[ch] = nodes.length - 1; } c = nodes[c].kids[ch]; } nodes[c].end = true; nodes[c].word = w; }
    const path = [], tpath = [0];
    const show = (no, cl = 'bad') => [G('board (# = used in the current path)', bd.map((row, i) => row.map((v, j) => ({ v, c: no && no[0] === i && no[1] === j ? cl : path.some(([a, b]) => a === i && b === j) ? (path[path.length - 1][0] === i && path[path.length - 1][1] === j ? 'on' : 'sel') : '' })))), trieShow(nodes, tpath.slice(), false, 'trie of words'), L('found', out)];
    const text = () => tpath.slice(1).map(k => nodes[k].ch).join(''), vars = (i, j) => [['i', i], ['j', j], ['found', out.length]]; let asks = 0;
    s(2, `Put ${d.w.join(', ')} into one trie. Then walk the board and the trie together, so one walk tests all words at once.`, show(), [['words', d.w.length]]);
    const dfs = (i, j, node) => { if (i < 0 || j < 0 || i >= Rn || j >= Cn) return; const c = bd[i][j]; const nx = c === '#' ? undefined : nodes[node].kids[c]; if (nx === undefined) { if (!path.length) s(5, `Start at (${i}, ${j}): no word starts with "${c}", so this start ends at once.`, show([i, j]), vars(i, j), !asks++ ? { ask: { q: `The next start cell (${i}, ${j}) holds "${c}", and the root has no child "${c}". What happens?`, right: 'This start ends at once', wrong: [`The four cells around it are tried`, 'The whole search ends'] } } : {}); return; }
      path.push([i, j]); tpath.push(nx); bd[i][j] = '#';
      if (nodes[nx].word) { out.push(nodes[nx].word); s(6, `(${i}, ${j}) completes "${nodes[nx].word}", a word of the list. Save it and clear it on the node, so it is not saved twice.`, show(), vars(i, j)); nodes[nx].word = null; }
      else s(7, `(${i}, ${j}) holds "${c}". The trie has a node for "${text()}", so a word may still come. Mark the cell and try its neighbours.`, show(), vars(i, j));
      const was = text(); let went = false;
      for (const [a, b] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) { const k = F.length; dfs(a, b, nx); went = went || F.length > k; }
      bd[i][j] = c; path.pop(); tpath.pop();
      s(9, `No ${went ? 'other ' : ''}neighbour of (${i}, ${j}) can continue "${was}". Put "${c}" back into the cell${path.length ? ` and return to "${text()}"` : '. This start is finished'}.`, show([i, j], 'r2'), vars(i, j)); };
    for (let i = 0; i < Rn; i++) for (let j = 0; j < Cn; j++) dfs(i, j, 0);
    s(12, `Every cell was tried as a start. ${out.length ? `Found: ${out.join(', ')}.` : 'No word of the list is on the board.'}`, show(), [['found', out.length]], { end: true }); F.res = out; return F; },
  check: d => F => { const Rn = d.b.length, Cn = d.b[0].length; const has = w => { const vis = new Set(); const go = (i, j, k) => { if (k === w.length) return true; if (i < 0 || j < 0 || i >= Rn || j >= Cn || vis.has(i * Cn + j) || d.b[i][j] !== w[k]) return false; vis.add(i * Cn + j); const r = go(i + 1, j, k + 1) || go(i - 1, j, k + 1) || go(i, j + 1, k + 1) || go(i, j - 1, k + 1); vis.delete(i * Cn + j); return r; }; for (let i = 0; i < Rn; i++) for (let j = 0; j < Cn; j++) if (go(i, j, 0)) return true; return false; }; const ex = [...new Set(d.w)].filter(has).sort(); return JSON.stringify(F.res.slice().sort()) === JSON.stringify(ex); } });
// ---------- bits and math ----------
const bits = (x, w = 5) => (x >>> 0).toString(2).padStart(w, '0').slice(-w).split('');
push({ topic: 'math', si: 2, id: 'cbits', name: 'Counting bits (bit DP)', lc: 338,
  code: ['function countBits(n) {', '  const r = [0];', '  for (let i = 1; i <= n; i++)', '    r.push(r[i >> 1] + (i & 1));   // i without its last bit, plus that bit', '  return r;', '}'],
  presets: [{ n: 8 }, { n: 15 }, { n: 0 }], gen: () => ({ n: R(1, 2, 15)[0] }),
  run(d) { const r = [0], F = [], s = rec(F), b2 = v => v.toString(2);
    const show = i => [G('i in binary', Array.from({ length: d.n + 1 }, (_, k) => bits(k).map(v => ({ v, c: k === i ? 'on' : k === i >> 1 && i > 0 ? 'sel' : '' }))), { rh: Array.from({ length: d.n + 1 }, (_, k) => `${k}`), ch: ['16', '8', '4', '2', '1'] }), A('r[i] = number of 1 bits', r, { cls: k => k === i ? 'on' : k === i >> 1 && i > 0 ? 'sel' : '' })];
    s(2, 'r[0] = 0, because 0 has no 1 bits. Every other i becomes a smaller number when its last binary digit is cut off, and the answer of that number is already in r.', show(0), [['r', '[0]']]);
    for (let i = 1; i <= d.n; i++) { const h = i >> 1, last = i & 1; r.push(r[h] + last);
      const wrong = [...new Set([i - 1, i - 2, h + 1, h - 1])].filter(k => k !== h && k >= 0).slice(0, 2).map(k => `r[${k}]`);
      s(4, `${i} is ${b2(i)} in binary. ${i > 1 ? `Cut off its last digit: ${b2(h)} is left, and that is the number ${h}.` : 'Without its only digit nothing is left, which counts as 0.'} So r[${i}] = r[${h}] + last digit = ${r[h]} + ${last} = ${r[i]}.`, show(i), [['i', i], ['i >> 1', h], ['i & 1', last]], i >= 4 ? { ask: { q: `i = ${i} is ${b2(i)} in binary. Cut off its last digit. Which older entry holds the count for the number that is left?`, right: `r[${h}]`, wrong } } : {}); }
    s(5, `Return [${r.join(', ')}]. ${d.n ? 'Each entry took one lookup and one addition, so the work is O(n).' : 'With n = 0 the loop never runs.'}`, show(-1), [['n', d.n]], { end: true }); F.res = r; return F; },
  check: (d, F, T) => JSON.stringify(F.res) === JSON.stringify(T.countBits(d.n)) });
push({ topic: 'math', si: 3, id: 'fpow', name: 'Pow(x, n) by fast exponentiation', lc: 50,
  code: ['function myPow(x, n) {', '  if (n < 0) { x = 1 / x; n = -n; }', '  let result = 1;', '  while (n > 0) {', '    if (n & 1) result *= x;     // this bit of n is set: include the current power', '    x *= x;                     // x, x², x⁴, x⁸, …', '    n = Math.floor(n / 2);', '  }', '  return result;', '}'],
  presets: [{ x: 2, n: 10 }, { x: -2, n: 13 }, { x: 2, n: -3 }], gen: () => ({ x: pick([-3, -2, 2, 3]), n: R(1, -6, 8)[0] }),
  run(d) { let x = d.x, n = d.n, result = 1, pw = 1; const F = [], s = rec(F), rows = [], t = v => +v.toFixed(6), par = v => (v < 0 ? `(${t(v)})` : `${t(v)}`), base = d.n < 0 ? `(1/${par(d.x)})` : par(d.x), top = Math.abs(d.n);
    const show = () => [G('bits of n, lowest first', [bits(top, 6).reverse().map((v, k) => ({ v, c: k < rows.length ? (v === '1' ? 'hit' : 'pre') : '' }))], { ch: Array.from({ length: 6 }, (_, k) => `2^${k}`) }), L('steps', rows)];
    const parts = bits(top, 6).reverse().flatMap((b, k) => b === '1' ? [2 ** k] : []).reverse(), sum = parts.length > 1 ? ` ${top} = ${parts.join(' + ')}, so we need only ${parts.map(q => `${base}^${q}`).join(' × ')}.` : '';
    if (n < 0) { x = 1 / x; n = -n; }
    s(2, `${d.n < 0 ? `n = ${d.n} is negative, so compute ${base}^${top}: x = 1/${par(d.x)} and n = ${top}.` : `n = ${n} is not negative, so x stays ${d.x}.`}${sum}`, show(), [['x', t(x)], ['n', n]]);
    s(3, `result = 1: nothing is multiplied in yet. x stands for ${base}^1, and each round will square it.`, show(), [['result', result], ['x', t(x)], ['n', n]]);
    while (n > 0) { const take = n & 1, old = result, was = n, sq = x; if (take) result *= x; rows.push(`bit ${take}: ${take ? `result ×= ${t(x)} → ${t(result)}` : 'skip'}`);
      const yes = 'Yes: x is multiplied into it', no = 'No: this power of x is skipped';
      s(5, take ? `n = ${n} is odd, so its lowest bit is 1. The answer needs ${base}^${pw}, which is in x: result = ${t(old)} × ${par(x)} = ${t(result)}.` : `n = ${n} is even, so its lowest bit is 0. The answer does not need ${base}^${pw}. result stays ${t(result)}.`, show(), [['result', t(result)], ['x', t(x)], ['n', n]], { ask: { q: `n is ${n} and x is ${t(x)}. Does result change in this round?`, right: take ? yes : no, wrong: [take ? no : yes] } });
      x *= x; n = Math.floor(n / 2); pw *= 2; s(7, `Square x: ${par(sq)} × ${par(sq)} = ${t(x)}, which is ${base}^${pw}. Halve n: ${was} becomes ${n}.${n ? '' : ' n is 0, so this last square is not used.'}`, show(), [['result', t(result)], ['x', t(x)], ['n', n]]); }
    s(9, `Return ${t(result)}, which is ${par(d.x)}^${d.n}. ${rows.length ? `n was halved ${rows.length} time${rows.length === 1 ? '' : 's'}, so there were ${rows.length} round${rows.length === 1 ? '' : 's'} and not ${top}.` : 'n is 0, so the loop never ran.'}`, show(), [['answer', t(result)]], { end: true }); F.res = result; return F; },
  check: d => F => Math.abs(F.res - Math.pow(d.x, d.n)) < 1e-9 * Math.max(1, Math.abs(Math.pow(d.x, d.n))) });
push({ topic: 'math', si: 4, id: 'gcd', name: 'Euclid’s algorithm for the GCD', lc: 1979,
  code: ['function findGCD(nums) {', '  let a = Math.min(...nums), b = Math.max(...nums);', '  while (b !== 0) [a, b] = [b, a % b];   // gcd(a, b) = gcd(b, a mod b)', '  return a;', '}'],
  presets: [{ a: [2, 5, 6, 9, 10] }, { a: [12, 48, 36] }, { a: [252, 105] }], gen: () => ({ a: R(4, 1, 300) }),
  run(d) { let a = Math.min(...d.a), b = Math.max(...d.a); const F = [], s = rec(F), rows = [];
    const show = () => [A('nums', d.a), L('steps (a, b)', rows)];
    s(2, `The GCD of the array is the GCD of its smallest and largest values: gcd(${a}, ${b}).`, show(), []);
    while (b !== 0) { rows.push(`(${a}, ${b}) → (${b}, ${a % b})`); [a, b] = [b, a % b]; s(3, `Any common divisor of a and b also divides a mod b, so gcd(a, b) = gcd(b, a mod b). Now (${a}, ${b}).`, show(), [['a', a], ['b', b]]); }
    s(4, `b = 0: the GCD is ${a}. O(log min(a, b)) steps.`, show(), [['answer', a]], { end: true }); F.res = a; return F; },
  check: (d, F, T) => F.res === T.gcd(Math.min(...d.a), Math.max(...d.a)) });
return NEW;

})();
const XALG = ALG.concat(NEW1, NEW2, NEW3);

// ---------------------------------------------------------------------------
// Listing fixes. Some older animations showed code that could not run as written:
// a line in plain words, or a helper that was never shown. Each fix below replaces
// such a line in place (so frame line numbers stay the same) and adds the helpers
// AFTER the last line. tools/check.js runs every listing named here on its presets.
// ---------------------------------------------------------------------------
const LISTING = {};   // id -> how to call the shown code: (fn, d) => answer
(() => {
  const fix = (id, lines, tail, call) => { const a = XALG.find(x => x.id === id); Object.entries(lines).forEach(([n, s]) => { a.code[n - 1] = s; }); a.code.push(...tail); LISTING[id] = call; };
  const HEAP = '// Heap is the class from the Heaps topic, card “Write the heap”. new Heap(cmp) keeps the smallest by cmp on top.';
  const NB = ['function neighbours(g, x, y) {              // the up, down, left and right cells that are inside the grid', '  return [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < g.length && b < g[0].length);', '}'];
  const TRIE = ['function buildTrie(words) {                   // one object per node; node.word marks the end of a word', '  const root = {};', '  for (const w of words) { let n = root; for (const c of w) n = n[c] || (n[c] = {}); n.word = w; }', '  return root;', '}'];
  fix('minwin', {}, ['function countChars(t) {                      // how many of each letter are needed', '  const m = new Map(); for (const c of t) m.set(c, (m.get(c) || 0) + 1); return m;', '}'], (f, d) => f(d.s, d.t));
  fix('koko', { 5: '    if (hoursAt(piles, mid) <= h) hi = mid;   // fast enough: try slower' }, ['function hoursAt(piles, speed) {               // hours needed at this speed', '  let hours = 0; for (const p of piles) hours += Math.ceil(p / speed); return hours;', '}'], (f, d) => f(d.p, d.h));
  fix('heapk', { 2: '  const h = new Heap((a, b) => a - b);   // min-heap' }, [HEAP], (f, d) => f(d.a, d.k));
  fix('stones', { 2: '  const h = new Heap((a, b) => b - a); stones.forEach(x => h.push(x));   // max-heap' }, [HEAP], (f, d) => f(d.st));
  fix('kmerge', { 2: '  const h = new Heap((a, b) => a.val - b.val), dummy = { next: null }; let tail = dummy;', 6: '    tail.next = n; tail = n;                           // join it behind the last node', 9: '  return dummy.next;' }, [HEAP], (f, d) => { const out = []; let n = f(d.ls.map(l => { let head = null; for (let i = l.length - 1; i >= 0; i--) head = { val: l[i], next: head }; return head; })); while (n && out.length < 1e5) { out.push(n.val); n = n.next; } return out; });
  fix('dijk', { 3: '  const adj = buildAdj(n, edges), h = new Heap((a, b) => a[0] - b[0]); h.push([0, src]);' }, ['function buildAdj(n, edges) {                  // undirected: each edge [u, v, w] goes both ways', '  const adj = Array.from({ length: n }, () => []);', '  for (const [u, v, w] of edges) { adj[u].push([v, w]); adj[v].push([u, w]); }', '  return adj;', '}', HEAP], (f, d) => f(d.n, d.e, d.s === undefined ? 0 : d.s));
  fix('islands', { 2: '  let count = 0; const seen = g.map(row => Array.from(row, () => false));', 9: '      for (const [a, b] of neighbours(g, x, y))' }, NB, (f, d) => f(d.g));
  fix('rot', { 2: '  let q = cells(g, 2), fresh = cells(g, 1).length, minutes = 0;   // rotten cells; count of fresh', 6: '      for (const [a, b] of neighbours(g, x, y))' }, ['function cells(g, v) {                         // every [row, column] that holds v', '  const out = []; g.forEach((row, i) => row.forEach((x, j) => { if (x === v) out.push([i, j]); })); return out;', '}'].concat(NB), (f, d) => f(d.g.map(r => r.slice())));
  fix('kahn', { 2: '  const [adj, indeg] = buildGraph(n, prerequisites);   // [a, b] means b → a', 3: '  const q = indeg.map((_, v) => v).filter(v => indeg[v] === 0), order = [];' }, ['function buildGraph(n, pre) {', '  const adj = Array.from({ length: n }, () => []), indeg = new Array(n).fill(0);', '  for (const [a, b] of pre) { adj[b].push(a); indeg[a]++; }', '  return [adj, indeg];', '}'], (f, d) => f(d.n, d.pre));
  fix('lcs', { 2: '  const dp = Array.from({ length: s.length + 1 }, () => new Array(t.length + 1).fill(0));' }, [], (f, d) => f(d.s, d.t));
  fix('suggest', {}, TRIE.concat(['function firstThree(node, out = []) {           // words below node, in letter order, at most 3', '  if (node.word && out.length < 3) out.push(node.word);', "  for (const c of Object.keys(node).sort()) if (c !== 'word' && out.length < 3) firstThree(node[c], out);", '  return out;', '}']), (f, d) => f(d.p, d.w));
  fix('wsearch2', {}, TRIE, (f, d) => f(d.b.map(r => r.split('')), d.w));
  // These two class listings had no constructor. It is added as line 2, so later frames move down by one.
  for (const [id, first, tail] of [['trie', '  constructor() { this.root = {}; }', ['  walk(s) { let n = this.root; for (const c of s) { n = n[c]; if (!n) return null; } return n; }']], ['rset', '  constructor() { this.vals = []; this.pos = new Map(); }', []]]) {
    const a = XALG.find(x => x.id === id), run0 = a.run; a.code.splice(1, 0, first); a.code.splice(a.code.length - 1, 0, ...tail);
    a.run = d => { const F = run0(d); F.forEach(f => { f.line++; }); return F; };
  }
  // The edit distance table is declared on two lines, so its later frames move down by one.
  const ed = XALG.find(x => x.id === 'edit'), ed0 = ed.run;
  ed.run = d => { const F = ed0(d); F.forEach(f => { f.line++; }); return F; };
  // The median listing was two loose methods. It becomes a class: two lines are added on top, so its frames move down by two.
  const m = XALG.find(x => x.id === 'median'), run0 = m.run;
  m.code = ['class MedianFinder {', '  constructor() { this.lo = new Heap((a, b) => b - a); this.hi = new Heap((a, b) => a - b); }'].concat(m.code.map(l => '  ' + l), ['}', HEAP]);
  m.run = d => { const F = run0(d); F.forEach(f => { f.line += 2; }); return F; };
  LISTING.median = (C, d) => { const o = new C(); return d.xs.map(x => { o.addNum(x); return o.findMedian(); }); };
})();
