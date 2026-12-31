// Renderer: turns one panel of an animation frame into HTML. No DOM, so node can load it.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// The width of a cell. ROOM is the width a lesson or the Playground has for its picture (0: not limited): there the cells shrink to fit a phone, but never below their text.
let ROOM = 0;
function cw(n, texts = []) {
  const w = n <= 8 ? 44 : n <= 10 ? 38 : n <= 13 ? 32 : 26; if (!ROOM) return w;
  const fit = g => Math.floor((ROOM + g) / n) - g, five = fit(5);
  return Math.min(w, Math.max(five >= 24 ? five : Math.min(23, fit(2)), 15, 6 + 8 * Math.max(0, ...texts.map(t => String(t).length))));
}
const fits = v => (String(v).length > 3 ? ` style="font-size:${Math.max(10, Math.round(51 / String(v).length))}px"` : '');   // a long text inside a circle
const gapOf = w => (ROOM && w < 24 ? 2 : 5);   // small cells stand closer together
function ptrLane(ptrs, W, w) { if (!ptrs.length) return ''; w = w || W; const rows = ptrs.map((p, r) => `<div class="lptr ${p.c}" style="left:${p.i * W}px;top:${r * 26}px;width:${w}px">▲ ${esc(p.n)}</div>`).join(''); return `<div class="llane" style="height:${ptrs.length * 26}px">${rows}</div>`; }
function rPanel(p) {
  const lab = p.label ? `<div class="plab">${esc(p.label)}</div>` : '';
  if (p.t === 'arr') { const w = cw(p.cells.length, p.cells.map(c => c.v)), W = w + gapOf(w); return `<div class="panel">${lab}<div class="lrow" style="--g:${gapOf(w)}px;--w:${w}px">${p.cells.map(c => `<div class="lc ${c.c}">${esc(c.v)}</div>`).join('')}</div><div class="lrow lidx" style="--g:${gapOf(w)}px;--w:${w}px">${p.cells.map((_, i) => `<span>${i}</span>`).join('')}</div>${ptrLane(p.ptrs, W)}</div>`; }
  if (p.t === 'bars') { const w = cw(p.vals.length, p.vals), W = w + gapOf(w), mx = Math.max(1, ...p.vals), u = 110 / mx; return `<div class="panel">${lab}<div class="lbars" style="--g:${gapOf(w)}px;--w:${w}px">${p.vals.map((v, i) => `<div class="lbc"><div class="lb ${p.cls(i)}" style="height:${v * u}px"></div><div class="lbv" style="bottom:${v * u + 2}px">${v}</div></div>`).join('')}</div><div class="lrow lidx" style="--g:${gapOf(w)}px;--w:${w}px">${p.vals.map((_, i) => `<span>${i}</span>`).join('')}</div>${ptrLane(p.ptrs, W)}</div>`; }
  if (p.t === 'water') { const w = cw(p.vals.length, p.vals), W = w + gapOf(w), mx = Math.max(1, ...p.vals.map((v, i) => v + (p.water[i] || 0))), u = Math.min(26, 130 / mx); return `<div class="panel">${lab}<div class="lbars" style="--g:${gapOf(w)}px;--w:${w}px;height:${mx * u + 24}px">${p.vals.map((v, i) => { const q = p.water[i] || 0; return `<div class="lbc" style="height:${mx * u + 24}px"><div class="lb ${p.cls(i)}" style="height:${v * u}px"></div><div class="lwat" style="bottom:${v * u}px;height:${q * u}px">${q ? '+' + q : ''}</div><div class="lbv" style="bottom:${(v + q) * u + 2}px">${v}</div></div>`; }).join('')}</div><div class="lrow lidx" style="--g:${gapOf(w)}px;--w:${w}px">${p.vals.map((_, i) => `<span>${i}</span>`).join('')}</div>${ptrLane(p.ptrs, W)}</div>`; }
  if (p.t === 'list') { const pre = p.kind === 'stack' ? '<span class="muted">bottom</span>' : p.kind === 'queue' ? '<span class="muted">front</span>' : ''; const post = p.kind === 'stack' ? '<span class="muted">top</span>' : ''; return `<div class="panel">${lab}<div class="lchips">${pre}${p.items.length ? p.items.map(x => `<span class="lchip">${esc(x)}</span>`).join('') : '<span class="muted">empty</span>'}${post}</div></div>`; }
  if (p.t === 'grid') { const head = p.ch ? `<tr>${p.rh ? '<th></th>' : ''}${p.ch.map(x => `<th>${esc(x)}</th>`).join('')}</tr>` : ''; return `<div class="panel">${lab}<div class="tw"><table class="lgrid">${head}${p.rows.map((r, i) => `<tr>${p.rh ? `<th>${esc(p.rh[i])}</th>` : ''}${r.map(c => `<td class="${c.c}">${esc(c.v)}</td>`).join('')}</tr>`).join('')}</table></div></div>`; }
  if (p.t === 'time') { const span = Math.max(1, p.hi - p.lo), X = v => ((v - p.lo) / span * 100); return `<div class="panel">${lab}<div class="ltime">${p.items.length ? p.items.map(it => `<div class="ltr"><div class="ltb ${it.c}${X(it.a) > 60 ? ' end' : ''}" style="left:${X(it.a)}%;width:${Math.max(1.5, X(it.b) - X(it.a))}%"><span>${esc(it.lab)}</span></div></div>`).join('') : '<div class="muted">empty</div>'}${p.mark !== undefined && p.mark !== null ? `<div class="ltm" style="left:${X(p.mark)}%"></div>` : ''}<div class="ltax"><span>${p.lo}</span><span>${p.hi}</span></div></div></div>`; }
  if (p.t === 'chain') { const n = p.nodes.length; let h = ''; if (!n) return `<div class="panel">${lab}<div class="muted">empty</div></div>`;
      const far = []; for (let i = 0; i < n - 1; i++) { const t = p.next[i]; if (t === i + 1 || (t === i - 1 && i > 0)) continue; if (t === -1 || t === undefined || t === null) { if (i > 0) far.push(`${p.nodes[i].v} → ∅`); } else if (p.nodes[t]) far.push(`${p.nodes[i].v} → ${p.nodes[t].v}`); } for (let i = 0; i < n; i++) { h += `<div class="lnode ${p.nodes[i].c}" @N>${esc(p.nodes[i].v)}</div>`; if (i < n - 1) { const r = p.next[i] === i + 1, l = p.next[i + 1] === i; h += `<div class="larw" @A>${r && l ? '⇄' : r ? '→' : l ? '←' : ' '}</div>`; } }
      const last = p.next[n - 1], tail = last === -1 ? '→ ∅' : last === n - 2 ? '' : `↩ to index ${last}`; const before = p.next[0] === -1 && n > 1 ? '∅ ←' : '';
      // In a lesson (ROOM) the nodes shrink until the whole list and a pointer behind its end fit.
      const hw = ROOM ? (before ? 32 : 0) : 36, end = Math.max(tail.length > 4 ? 100 : tail ? 36 : 0, ...p.ptrs.map(x => (x.i >= n ? 20 + 8 * x.n.length : 0)));
      const W = ROOM ? Math.min(58, Math.max(33, Math.floor((ROOM - hw - end) / (n - 0.25)))) : 58, aw = W < 48 ? 12 : 18, dw = W - aw;
      const small = W < 58, body = h.replace(/@N/g, small ? `style="width:${dw}px;height:${dw}px${dw < 32 ? ';font-size:13px' : ''}"` : '').replace(/@A/g, small ? `style="width:${aw}px;flex:0 0 ${aw}px;font-size:12px"` : '');
      return `<div class="panel">${lab}<div class="lchain"><span class="lhd" style="width:${hw}px;flex:0 0 ${hw}px;white-space:nowrap">${before}</span>${body}<span class="muted" style="margin-left:4px;white-space:nowrap">${tail}</span></div>${far.length ? `<div class="muted" style="font-size:13px;margin:2px 0 0 ${hw}px">other links: ${esc(far.join(' · '))}</div>` : ''}<div style="margin-left:${hw}px">${ptrLane(p.ptrs, W, dw)}</div></div>`; }
  if (p.t === 'tree') { if (!p.nodes.length) return `<div class="panel">${lab}<div class="muted">empty</div></div>`; const mxx = Math.max(...p.nodes.map(n => n.x)), mxy = Math.max(...p.nodes.map(n => n.y)), sx = ROOM ? Math.max(28, Math.min(46, (ROOM - 20) / (mxx + 1))) : 46, sy = ROOM && mxy > 3 ? 50 : 62, Wd = (mxx + 1) * sx + 20, Ht = (mxy + 1) * sy + 20, P = n => [n.x * sx + 10 + sx / 2, n.y * sy + 28];
      const byId = Object.fromEntries(p.nodes.map(n => [n.id, n]));
      return `<div class="panel">${lab}<div class="tw"><svg class="lsvg" width="${Wd}" height="${Ht}" viewBox="0 0 ${Wd} ${Ht}">${p.edges.map(([a, b]) => { const A2 = P(byId[a]), B2 = P(byId[b]); return `<line x1="${A2[0]}" y1="${A2[1]}" x2="${B2[0]}" y2="${B2[1]}" class="le"/>`; }).join('')}${p.nodes.map(n => { const [x, y] = P(n); return `<g class="ln ${n.c}"><circle cx="${x}" cy="${y}" r="17"/><text x="${x}" y="${y + 5}" text-anchor="middle"${fits(n.v)}>${esc(n.v)}</text>${n.lab ? `<text class="ll" x="${x}" y="${y + 33}" text-anchor="middle">${esc(n.lab)}</text>` : ''}</g>`; }).join('')}</svg></div></div>`; }
  if (p.t === 'graph') { const Wd = ROOM ? Math.min(460, ROOM) : 460, Ht = Wd < 400 ? 260 : 300, P = n => [30 + n.x * (Wd - 60), 26 + n.y * (Ht - 60)]; const byId = Object.fromEntries(p.nodes.map(n => [n.id, n]));
      const ys = p.nodes.map(n => P(n)[1]), Y0 = ys.length ? Math.min(...ys) - 20 : 0, Yh = ys.length ? Math.max(...ys) + 40 - Y0 : Ht;   // no empty space above and below
      // Links between the same two nodes stand beside each other.
      const same = {}, pair = e => [e.a, e.b].map(String).sort().join('|'); p.edges.forEach(e => (same[pair(e)] = same[pair(e)] || []).push(e));
      const beside = e => { const l = same[pair(e)]; return l.length < 2 ? 0 : ((l.length - 1) / 2 - l.indexOf(e)) * 11 * (String(e.a) <= String(e.b) ? 1 : -1); };
      return `<div class="panel">${lab}<div class="tw"><svg class="lsvg" width="${Wd}" height="${Yh}" viewBox="0 ${Y0} ${Wd} ${Yh}"><defs><marker id="lar" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="lam"/></marker></defs>${p.edges.map(e => { const A2 = P(byId[e.a]), B2 = P(byId[e.b]); const dx = B2[0] - A2[0], dy = B2[1] - A2[1], len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, off = beside(e); const x1 = A2[0] + ux * 19 - uy * off, y1 = A2[1] + uy * 19 + ux * off, x2 = B2[0] - ux * 21 - uy * off, y2 = B2[1] - uy * 21 + ux * off; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="le ${e.c}" ${e.dir ? 'marker-end="url(#lar)"' : ''}/>${e.w !== undefined ? `<text class="lw" x="${(x1 + x2) / 2 - uy * 10}" y="${(y1 + y2) / 2 + ux * 10 + 4}" text-anchor="middle">${e.w}</text>` : ''}`; }).join('')}${p.nodes.map(n => { const [x, y] = P(n); return `<g class="ln ${n.c}"><circle cx="${x}" cy="${y}" r="17"/><text x="${x}" y="${y + 5}" text-anchor="middle"${fits(n.v)}>${esc(n.v)}</text>${n.lab ? `<text class="ll" x="${x}" y="${y + 34}" text-anchor="middle">${esc(n.lab)}</text>` : ''}</g>`; }).join('')}</svg></div></div>`; }
  return '';
}

// ---------------------------------------------------------------------------
// DSA: the registry every js/problems/*.js file writes into, plus small helpers.
// One call per problem: DSA.problem({ num, ask, signals, hints, idea, steps, cx, traps, follow, ... }).
// A problem either reuses an existing animation (anim: '<id>') or brings its own
// { fn, code, call, presets, gen, tests, brute, run }. See .claude/skills/dsa-course/SKILL.md.
// ---------------------------------------------------------------------------
const DSA = {
  topic(id, t) { Object.assign(TOPICS.find(x => x.id === id), t); },   // js/topics/<id>.js
  problems: {},
  // Developer questions (js/think/*.js): num -> [{ at, q, right, wrong, why, proof }]. `at` is the code line
  // whose first frame the question stands before; 0 = before the first step, 'end' = before the last one.
  thinks: {},
  think(num, list) { if (DSA.thinks[num]) throw new Error('DSA.think: ' + num + ' is registered twice'); DSA.thinks[num] = list; },
  // The frame where `line` runs for the n-th time (default the first), or its last run when there are fewer; -1 if never.
  visit(F, line, n = 1) { const at = F.map((f, k) => k > 0 && f.line === line ? k : -1).filter(k => k > 0); return at.length ? at[Math.min(n, at.length) - 1] : -1; },
  // Every question of one run: frame index -> list. All developer questions, and at most three "what happens
  // next" questions of the frames, each with a different kind of answer, so the same one is not asked ten times.
  // On one step "what happens" comes before "why", so the reason does not give the answer away. Only the opening
  // question (at: 0) stays first.
  questions(num, F) {
    const out = {}, add = (i, q) => (out[i] = out[i] || []).push(q), kinds = new Set(), last = F.length - 1;
    for (const t of DSA.thinks[num] || []) { const i = t.at === 0 ? Math.min(1, last) : t.at === 'end' ? last : DSA.visit(F, t.at, t.visit); if (i > 0) add(i, t); }
    F.forEach((f, i) => {
      if (!i || !f.ask) return;
      const right = f.ask.right !== undefined ? f.ask.right : f.ask.opts[f.ask.ans], kind = String(right).replace(/"[^"]*"|[-−]?\d+/g, '#');
      if (kinds.size < 3 && !kinds.has(kind)) { kinds.add(kind); const l = out[i] = out[i] || []; l.splice(l.filter(q => q.at === 0).length, 0, f.ask); }
    });
    return out;
  },
  problem(p) {
    if (DSA.problems[p.num]) throw new Error('DSA.problem: ' + p.num + ' is registered twice');
    DSA.problems[p.num] = p;
  },
  // Linked lists as plain objects { val, next }.
  ll: {
    from(a) { let head = null; for (let i = a.length - 1; i >= 0; i--) head = { val: a[i], next: head }; return head; },
    to(head) { const out = []; let guard = 0; while (head && guard++ < 10000) { out.push(head.val); head = head.next; } return out; },
  },
  // Binary trees as { val, left, right }, written as a level-order array with null for a missing child.
  tree: {
    from(lv) {
      if (!lv.length || lv[0] === null) return null;
      const root = { val: lv[0], left: null, right: null }, q = [root]; let i = 1, h = 0;
      while (i < lv.length && h < q.length) {
        const n = q[h++];
        if (i < lv.length && lv[i] !== null) { n.left = { val: lv[i], left: null, right: null }; q.push(n.left); } i++;
        if (i < lv.length && lv[i] !== null) { n.right = { val: lv[i], left: null, right: null }; q.push(n.right); } i++;
      }
      return root;
    },
    to(root) {
      if (!root) return []; const out = [], q = [root]; let h = 0;
      while (h < q.length) { const n = q[h++]; if (!n) { out.push(null); continue; } out.push(n.val); q.push(n.left, n.right); }
      while (out.length && out[out.length - 1] === null) out.pop();
      return out;
    },
  },
  // Class-design problems: d = { init: [...], ops: [['method', ...args], ...] }. Returns the list of results.
  ops(Cls, d) { const o = new Cls(...(d.init || [])); return d.ops.map(([m, ...args]) => { const r = o[m](...args); return r === undefined ? null : r; }); },
  // Comparators for answers that are right in more than one form.
  same: {
    exact: (a, b) => JSON.stringify(a) === JSON.stringify(b),
    unordered: (a, b) => Array.isArray(a) && Array.isArray(b) && JSON.stringify(a.map(x => JSON.stringify(x)).sort()) === JSON.stringify(b.map(x => JSON.stringify(x)).sort()),
    unordered2: (a, b) => { const n = x => Array.isArray(x) ? x.map(y => JSON.stringify(Array.isArray(y) ? y.slice().sort() : y)).sort() : null; return Array.isArray(a) && Array.isArray(b) && JSON.stringify(n(a)) === JSON.stringify(n(b)); },
    approx: (a, b) => typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) < 1e-6,
  },
  // Full lessons (js/lessons/*.js, loaded when the page opens). See section 3d of the dsa-course skill.
  lessons: {},
  lesson(num, L) { if (DSA.lessons[num]) throw new Error('DSA.lesson: ' + num + ' is registered twice'); DSA.lessons[num] = L; },
  // The source of one listing with its helpers, and the name it defines.
  source(num, code, uses) {
    const p = DSA.problems[num], src = code.join('\n'), name = p.fn || (src.match(/^(?:async )?(?:function\*?|class) +(\w+)/m) || [])[1];
    // The older animations use Heap without naming it in `uses`: the learner's worker has no Heap of its own, so it is added here.
    const need = (uses || p.uses || []).slice(); if (/\bnew Heap\(/.test(src) && !need.includes('Heap')) need.push('Heap');
    return { src: `${need.map(u => TPL[u].code).join('\n')}\n${src}`, name };
  },
  callOf(num) { const c = (DSA.lessons[num] || {}).call || DSA.problems[num].call; return String(c).replace(/^(?!function\b|async\b)(\w+\s*\([^)]*\)\s*\{)/, 'function $1'); },
  // The right answer for one input: brute force when the problem has one, else the checked animation.
  truth(num, d) { const p = DSA.problems[num], c = JSON.parse(JSON.stringify(d)); return p.brute ? p.brute(c) : DSA.playable(num).run(c).res; },
  sameOf(num) { return DSA.problems[num].same || DSA.same.exact; },
  // The inputs that "Run my code" uses: the examples, the typed tests and some random ones.
  inputsOf(num, n = 200) { const p = DSA.problems[num], a = DSA.playable(num), out = a.presets.concat((p.tests || []).map(t => t[0])); for (let i = 0; i < n; i++) out.push(a.gen()); return JSON.parse(JSON.stringify(out)); },
  // The code of a "build it" task. pick: the order of the blocks, or the chosen line for every gap (0 = the real one).
  built(code, b, pick) {
    if (b.gaps) return code.map((ln, i) => { const g = b.gaps.findIndex(x => x.line === i + 1); return g < 0 || !pick[g] ? ln : ln.match(/^\s*/)[0] + b.gaps[g].wrong[pick[g] - 1]; });
    const bl = b.blocks, cut = ([from, to]) => code.slice(from - 1, to);
    return code.slice(0, bl[0][0] - 1).concat(pick.flatMap(i => cut(bl[i])), code.slice(bl[bl.length - 1][1]));
  },
  // What the player needs to play a problem: its own animation, or the existing one it points at.
  playable(num) {
    const p = DSA.problems[num]; if (!p) return null;
    if (p.anim) { const a = XALG.find(x => x.id === p.anim); return a ? Object.assign({}, a, { num }) : null; }
    if (!p.run) return null;
    return { id: 'p' + num, num, lc: num, name: p.name || '', code: p.code, presets: p.presets, gen: p.gen, run: p.run };
  },
};
