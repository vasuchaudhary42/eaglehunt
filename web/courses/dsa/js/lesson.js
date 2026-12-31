// The lesson player of a problem page: one part on screen at a time.
// Parts: do it by hand, the first ideas, the key idea in pictures, the code in blocks, build it, say it.
// The content is in js/lessons/*.js; the format is in section 3d of the dsa-course skill.
const LN = { num: 0, L: null, tabs: [], t: 0, k: 0, hand: null, ask: null, said: '', pick: [], res: null, run: null };

// A value as a picture: a grid as a table, a short list as cells, everything else as text. cls(i, j) colours a cell.
function valueHTML(v, o = {}) {
  const flat = x => Array.isArray(x) && x.every(y => !Array.isArray(y) && y !== null), cell = x => (typeof x === 'string' ? (o.plain ? x : `"${x}"`) : String(x));
  if (o.grid && Array.isArray(v) && v.length) { const rows = v.map(r => (typeof r === 'string' ? r.split('') : r)); return `<div class="tw"><table class="lgrid vgrid">${rows.map((r, i) => `<tr>${r.map((x, j) => `<td class="${o.cls ? o.cls(i, j) || '' : ''}">${esc(x === '' ? ' ' : x)}</td>`).join('')}</tr>`).join('')}</table></div>`; }
  if (o.chain && flat(v) && v.length && v.length <= 12) return `<div class="vcells">${v.map(x => `<span class="vc rnd">${esc(cell(x))}</span>`).join('<i>→</i>')}</div>`;
  if (flat(v) && v.length && v.length <= 14 && v.every(x => cell(x).length <= 8)) return `<div class="vcells">${v.map((x, i) => `<span class="vc">${esc(cell(x))}${o.idx ? `<small>${i}</small>` : ''}</span>`).join('')}</div>`;
  return `<code class="vtext">${esc(o.text !== undefined ? o.text : DSA.txt(v))}</code>`;
}
// Time and space of a page's `cx` text as two tiles; text that does not split stays one tile.
function costHTML(cx) {
  const parts = cx.split(/(?<=\.)\s+(?=O\(|Space )/), tiles = [];
  for (const p of parts) {
    const m = p.match(/O\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)/), lab = /time and (extra )?space/i.test(p) ? 'Time and space' : /\btime\b/i.test(p.split(/[.:]/)[0]) ? 'Time' : /\b(space|memory)\b/i.test(p) ? 'Space' : '';
    if (!m || !lab || tiles.some(t => t[0] === lab)) return `<div class="costs"><div class="cost"><span>Cost</span><p>${tip(esc(cx))}</p></div></div>`;
    const rest = p.replace(m[0], '').replace(/^\s*(on average\s*)?(extra\s*)?(time and (extra )?space|time|space|memory)\b(?=[.:,])[.:,]?\s*/i, (x, avg) => (avg ? 'On average. ' : '')).trim(), keep = p.startsWith(m[0]) ? rest : p;
    tiles.push([lab, m[0], keep]);
  }
  return `<div class="costs">${tiles.map(([l, o, t]) => `<div class="cost"><span>${l}</span><b>${esc(o)}</b>${t && t !== '.' ? `<p>${tip(esc(t[0].toUpperCase() + t.slice(1)))}</p>` : ''}</div>`).join('')}</div>`;
}

const lnShuffle = (n, seed) => { const o = Array.from({ length: n }, (_, i) => i); let s = seed; for (let i = n - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = s % (i + 1); [o[i], o[j]] = [o[j], o[i]]; } return o; };
const lnFile = num => (DSA.LESSON_FILE || {})[num];
const lessonHTML = p => (lnFile(p.num) ? `<h2 id="lesson">Learn it step by step</h2><section class="card lesson" id="lessonBox" aria-label="Lesson"><p class="muted">Loading the lesson…</p></section>` : '');
function lessonInit(p) {
  if (!p || !lnFile(p.num) || !$('lessonBox')) return;
  const start = () => { if (!$('lessonBox') || !DSA.lessons[p.num]) return; lnStart(p.num); };
  if (DSA.lessons[p.num]) return start();
  // One file holds the lessons of several problems: ask for it once, however fast the learner moves between them.
  const src = `js/lessons/${lnFile(p.num)}.js`, on = document.querySelector(`script[src="${src}"]`);
  if (on) { on.addEventListener('load', start); return; }
  const s = document.createElement('script'); s.src = src; s.addEventListener('load', start);
  s.onerror = () => { s.remove(); if ($('lessonBox')) $('lessonBox').innerHTML = '<p>The lesson did not load. Check the connection and open the page again.</p>'; };
  document.head.append(s);
}
function lnStart(num) {
  const L = DSA.lessons[num], b = L.build;
  if (LN.run) LN.run.terminate();
  Object.assign(LN, { num, L, t: 0, k: 0, hand: null, ask: null, said: '', res: null, run: null, see: L.see(), a: DSA.playable(num) });
  LN.a.num = num; LN.pick = lnFresh(b);
  LN.tabs = [['hand', 'By hand'], ...L.ideas.map((x, i) => ['idea' + i, x.name]), ['see', 'The key idea'], ['code', 'The code'], ['build', 'Build it'], ['say', 'Explain it']];
  lnDraw();
}
const lnFresh = b => (b.gaps ? b.gaps.map(() => null) : (o => (o.every((x, i) => x === i) ? o.reverse() : o))(lnShuffle(b.blocks.length, LN.num || 7)));
const lnGrid = () => { const ex = DSA.example(LN.a, LN.a.presets[0], LN.a.run(JSON.parse(JSON.stringify(LN.a.presets[0])))); return (ex.raw || []).some(([n, v]) => DSA.isGrid(n, v)); };
const lnVal = (v, cls) => valueHTML(v, { grid: lnGrid() && Array.isArray(v) && v.length > 0 && Array.isArray(v[0]), cls });
const lnInput = d => (LN.L.pic ? LN.L.pic(d).map(rPanel).join('') : (DSA.example(LN.a, d, LN.a.run(JSON.parse(JSON.stringify(d)))).raw || []).map(([n, v]) => `<div class="plab">${esc(n)}</div>${valueHTML(v, { grid: DSA.isGrid(n, v), idx: true })}`).join(''));
const lnCode = (code, o = {}) => `<pre class="code lcode lncode">${code.map((l, i) => `<div class="cl ${o.on && o.on(i + 1) ? 'cur' : ''}"><i>${(o.from || 1) + i}</i><span>${hl(l) || ' '}</span></div>`).join('')}</pre>`;
const lnTag = (l, t) => `<span class="ctag"><small>${l}</small>${esc(t)}</span>`;
const big = n => (n >= 1e15 ? 'over a million billion' : n >= 1e9 ? `${+(n / 1e9).toPrecision(3)} billion` : n >= 1e6 ? `${+(n / 1e6).toPrecision(3)} million` : Math.round(n).toLocaleString('en-US'));

const LNVIEW = {
  hand() {
    const h = LN.L.hand, d = LN.a.presets[h.preset || 0], opts = [[DSA.truth(LN.num, d), h.why], ...h.wrong], order = lnShuffle(opts.length, LN.num), done = LN.hand !== null;
    return `<p class="lnlead">${esc(h.ask)}</p><div class="lnpic">${lnInput(d)}</div>
      <div class="lnopts">${order.map(i => `<button type="button" class="lnopt ${done ? (i === 0 ? 'ok' : i === LN.hand ? 'no' : 'dim') : ''}" data-hand="${i}" ${done ? 'disabled' : ''}>${lnVal(opts[i][0])}</button>`).join('')}</div>
      ${done ? `<div class="call ${LN.hand ? 'no' : 'ok'}" role="status"><b>${LN.hand ? 'Not quite.' : 'Right.'}</b> ${LN.hand ? `${esc(opts[LN.hand][1])} ` : ''}${esc(h.why)}</div>` : '<p class="muted">Work it out yourself, then tap your answer.</p>'}`;
  },
  idea(i) {
    const x = LN.L.ideas[i], b = LN.L.best, tag = x.fails ? ['no', 'Wrong answer'] : x.slow ? ['warn', 'Right, but slow'] : ['warn', 'Right, but ' + (x.but || 'uses extra memory')];
    let proof = '';
    if (x.fails) {
      const got = lnRunHere(x, x.fails.d), want = DSA.truth(LN.num, x.fails.d), diff = Array.isArray(got) && Array.isArray(got[0]) && Array.isArray(want) ? (r, c) => (got[r][c] !== want[r][c] ? 'bad' : '') : null;
      proof = `<div class="lnio"><div><small>Input</small>${lnInput(x.fails.d)}</div><div><small>This code gives</small>${lnVal(got, diff)}</div><div><small>Right answer</small>${lnVal(want)}</div></div>`;
    } else if (x.slow) {
      const z = LN.L.sizes; proof = `<table class="lntab"><thead><tr><th>${esc(z.of[0].toUpperCase() + z.of.slice(1))}</th><th>This idea</th><th>${esc(b.name)}</th></tr></thead><tbody>${z.n.map(n => `<tr><td>${big(n)}</td><td class="nobad">${big(x.slow.steps(n))} steps</td><td>${big(b.steps(n))} steps</td></tr>`).join('')}</tbody></table>`;
    }
    return `<div class="lnhead"><span class="verdict ${tag[0]}">${tag[1]}</span>${lnTag('Time', x.cx[0])}${lnTag('Space', x.cx[1])}</div><p class="lnlead">${esc(x.say)}</p>
      <div class="lncols"><div>${lnCode(x.code)}</div><div>${x.slow ? proof : ''}<p style="margin:0">${esc(x.fails ? x.fails.why : x.slow ? x.slow.why : x.extra)}</p></div></div>${x.fails ? proof : ''}
      <div class="call keep"><b>Keep this:</b> ${esc(x.learn)}</div>`;
  },
  see() {
    const f = LN.see[LN.k], q = LN.ask;
    if (q) { const prev = LN.see[LN.k - 1] || f; return `<div class="lnpic">${(q.show || prev.panels).map(rPanel).join('')}</div><div class="ask"><p>${esc(q.q)}</p><div class="filters long">${q.opts.map((o, i) => `<button class="chip" type="button" data-lnans="${i}">${esc(o)}</button>`).join('')}</div></div>`; }
    return `<div class="lnpic">${f.panels.map(rPanel).join('')}</div><p class="lnnote" role="status">${LN.said ? `<b>${esc(LN.said)}</b> ` : ''}${esc(f.note)}</p><p class="muted lncount">Picture ${LN.k + 1} of ${LN.see.length}</p>`;
  },
  code() {
    const c = LN.a.code;
    return `<p class="lnlead">${esc(LN.L.best.name)}: ${LN.L.parts.length} blocks. Read what each block does and why it stands there.</p><ol class="lnparts">${LN.L.parts.map((p, i) => `<li><div class="lnp"><b><span>${i + 1}</span>${esc(p.name)}</b><p>${esc(p.what)}</p><p class="why"><b>Why:</b> ${esc(p.why)}</p></div>${lnCode(c.slice(p.lines[0] - 1, p.lines[1]), { from: p.lines[0] })}</li>`).join('')}</ol>`;
  },
  build() {
    const b = LN.L.build, c = LN.a.code, r = LN.res, bare = l => l.replace(/\s*\/\/.*$/, '');
    let work;
    if (b.gaps) work = `<p class="lnlead">${b.gaps.length} lines are missing. Choose each one, then run your code.</p><div class="lncols"><div>${`<pre class="code lcode lncode">${c.map((l, i) => { const g = b.gaps.findIndex(x => x.line === i + 1), v = g < 0 ? null : LN.pick[g]; return `<div class="cl ${g < 0 ? '' : 'gap'}"><i>${i + 1}</i><span>${g < 0 ? hl(bare(l)) || ' ' : `${l.match(/^\s*/)[0]}${v === null ? `<em>line ${g + 1}: ?</em>` : hl(v ? b.gaps[g].wrong[v - 1] : bare(l).trim())}`}</span></div>`; }).join('')}</pre>`}</div>
      <div>${b.gaps.map((g, k) => `<fieldset class="lngap"><legend>${k + 1}. ${esc(g.q)}</legend>${lnShuffle(g.wrong.length + 1, LN.num + k * 3 + 1).map(o => `<button type="button" class="chip" data-gap="${k},${o}" aria-pressed="${LN.pick[k] === o}"><code>${esc(o ? g.wrong[o - 1] : bare(c[g.line - 1]).trim())}</code></button>`).join('')}</fieldset>`).join('')}</div></div>`;
    else work = `<p class="lnlead">These are the blocks of the answer in the wrong order. Put them right, then run your code.</p><ol class="lnblocks">${LN.pick.map((x, i) => { const [f, t] = b.blocks[x], ls = c.slice(f - 1, t).map(bare), cut = Math.min(...ls.map(l => l.search(/\S/))); return `<li><pre class="code">${ls.map(l => hl(l.slice(cut))).join('\n')}</pre><span><button class="chip" type="button" data-mv="${i},-1" aria-label="Move block ${i + 1} up" ${i ? '' : 'disabled'}>↑</button><button class="chip" type="button" data-mv="${i},1" aria-label="Move block ${i + 1} down" ${i < LN.pick.length - 1 ? '' : 'disabled'}>↓</button></span></li>`; }).join('')}</ol>`;
    const left = LN.pick.filter(x => x === null).length;
    let out = '';
    if (r === 'run') out = '<p class="muted">Running…</p>';
    else if (r && r.ok) out = `<div class="call ok"><b>Correct on all ${r.n} tests.</b> You built the answer yourself.</div>`;
    else if (r) out = `<div class="call no"><b>${r.stuck ? 'Your code never ends' : r.e ? 'Your code stops with an error' : 'Wrong answer'} on this input.</b> ${esc(r.tip || '')}</div><div class="lnio"><div><small>Input</small>${lnInput(r.d)}</div><div><small>Your code gives</small>${r.stuck ? '<code class="vtext">no answer</code>' : r.e ? `<code class="vtext">${esc(r.e)}</code>` : lnVal(r.v)}</div><div><small>Right answer</small>${lnVal(r.want)}</div></div>`;
    return `${work}<div class="filters"><button class="chip primary" type="button" id="lnRun" ${left || r === 'run' ? 'disabled' : ''}>Run my code</button><button class="chip" type="button" id="lnReset">Start again</button>${left ? `<span class="muted">${left} line${left > 1 ? 's' : ''} still open</span>` : ''}</div><div id="lnOut" aria-live="polite">${out}</div>`;
  },
  say() {
    const L = LN.L, rows = L.ideas.map(x => [x.name, ...x.cx, x.fails ? ['no', 'Wrong'] : x.slow ? ['warn', 'Slow'] : ['warn', x.but ? 'Right, but ' + x.but : 'Extra memory']]).concat([[L.best.name, ...L.best.cx, ['ok', L.best.tag || 'Best']]]);
    return `<p class="lnlead">Say these sentences aloud. This is how you explain the answer in an interview.</p><ol class="lnsay">${L.say.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      <div class="tw"><table class="lntab"><thead><tr><th>Idea</th><th>Time</th><th>Space</th><th></th></tr></thead><tbody>${rows.map(([n, t, s, v]) => `<tr><td>${esc(n)}</td><td><code>${esc(t)}</code></td><td><code>${esc(s)}</code></td><td><span class="verdict ${v[0]}">${v[1]}</span></td></tr>`).join('')}</tbody></table></div>`;
  },
};
// The code of a "first idea" is checked by check.js on this very input, so it is safe to run on the page.
function lnRunHere(x, d) { const s = DSA.source(LN.num, x.code, x.uses), f = new Function(`${s.src}\n; return ${s.name};`)(), run = new Function('DSA', `return (${DSA.callOf(LN.num)})`)(DSA); const v = run(f, JSON.parse(JSON.stringify(d))); return v === undefined ? null : v; }

function lnDraw() {
  const [id, name] = LN.tabs[LN.t], last = LN.t === LN.tabs.length - 1, m = id.match(/^idea(\d+)/);
  ROOM = $('lessonBox').clientWidth - (innerWidth <= 760 ? 28 : 36);
  $('lessonBox').innerHTML = `<div class="lntabs">${LN.tabs.map(([, n], i) => `<button type="button" data-lntab="${i}" aria-pressed="${i === LN.t}"><b>${i + 1}</b><span>${esc(n)}</span></button>`).join('')}</div>
    <div class="lnbody"><h3><span class="muted">Part ${LN.t + 1} of ${LN.tabs.length}</span>${m ? `${LN.L.ideas.length > 1 ? `Idea ${Number(m[1]) + 1}` : 'First idea'}: ${esc(name)}` : esc({ hand: 'Do it by hand', see: 'The key idea in pictures', code: 'The code, block by block', build: 'Build it yourself', say: 'Explain it' }[id])}</h3>
    ${m ? LNVIEW.idea(Number(m[1])) : LNVIEW[id]()}</div>
    <div class="lnnav"><button class="chip" type="button" id="lnBack" ${LN.t || LN.k ? '' : 'disabled'}>Back</button><button class="chip primary" type="button" id="lnNext" ${LN.ask || last ? 'disabled' : ''}>${last ? 'Last part' : id === 'see' && LN.k < LN.see.length - 1 ? 'Next picture' : `Next: ${esc(LN.tabs[LN.t + 1][1])}`}</button></div>`;
  ROOM = 0;
}
// Open one picture. A picture with a question asks first, over the picture before it.
function lnSee(k) { LN.k = k; LN.said = ''; const q = LN.see[k].ask; if (!q) { LN.ask = null; return; } const o = lnShuffle(q.wrong.length + 1, LN.num + k + 1), all = [q.right, ...q.wrong]; LN.ask = { q: q.q, opts: o.map(i => all[i]), ans: o.indexOf(0), right: q.right, show: q.show ? q.show : null }; }
function lnGo(t) { LN.t = t; LN.k = 0; LN.ask = null; LN.said = ''; if (LN.tabs[t][0] === 'see') lnSee(0); lnDraw(); const y = $('lesson').getBoundingClientRect().top; if (y < 0) $('lesson').scrollIntoView({ block: 'start' }); }
function lnRun() {
  const num = LN.num, b = LN.L.build, s = DSA.source(num, DSA.built(LN.a.code, b, LN.pick)), inputs = DSA.inputsOf(num), same = DSA.sameOf(num), pick = LN.pick.slice(); let i = 0, timer;
  const w = LN.run = new Worker('js/runner.js');
  const end = r => { clearTimeout(timer); w.terminate(); if (LN.run !== w || LN.num !== num || !$('lessonBox')) return; LN.run = null; if (r.ok) r.n = inputs.length; else { r.d = inputs[i]; r.want = DSA.truth(num, inputs[i]); r.tip = lnTip(b, pick); } LN.res = r; if (LN.tabs[LN.t][0] === 'build') lnDraw(); };
  const wait = () => { clearTimeout(timer); timer = setTimeout(() => end({ stuck: true }), 3000); };
  LN.res = 'run'; lnDraw(); timer = setTimeout(() => end({ e: 'The code could not start. Try again.' }), 20000);
  w.onerror = () => end({ e: 'The code could not start.' });
  w.onmessage = ({ data: r }) => { if (r.ready) return wait(); if (r.done) return end({ ok: true }); if (r.e) return end({ e: r.e }); if (!same(r.v, DSA.truth(num, inputs[i]), inputs[i])) return end({ v: r.v }); i++; wait(); };
  w.postMessage({ src: s.src, name: s.name, call: DSA.callOf(num), inputs });
}
function lnTip(b, pick) {
  if (b.gaps) { const g = pick.findIndex(x => x > 0); return g < 0 ? '' : `Look at line ${g + 1} again. ${b.gaps[g].why[pick[g] - 1]}`; }
  const t = (b.tips || []).find(([x, y]) => pick.indexOf(x) < pick.indexOf(y)); return t ? t[2] : '';
}
document.addEventListener('click', e => {
  const b = e.target.closest('#lessonBox button'); if (!b || b.disabled) return; const s = b.dataset;
  if (s.lntab !== undefined) return lnGo(Number(s.lntab));
  if (s.hand !== undefined) LN.hand = Number(s.hand);
  else if (s.lnans !== undefined) { const q = LN.ask; LN.said = Number(s.lnans) === q.ans ? 'Right.' : `Not quite. The answer: ${q.right}.`; LN.ask = null; }
  else if (s.gap !== undefined) { const [g, o] = s.gap.split(',').map(Number); LN.pick[g] = o; LN.res = null; }
  else if (s.mv !== undefined) { const [i, x] = s.mv.split(',').map(Number); [LN.pick[i], LN.pick[i + x]] = [LN.pick[i + x], LN.pick[i]]; LN.res = null; }
  else if (b.id === 'lnRun') return lnRun();
  else if (b.id === 'lnReset') { LN.pick = lnFresh(LN.L.build); LN.res = null; }
  else if (b.id === 'lnBack') { if (LN.tabs[LN.t][0] === 'see' && LN.k) { LN.k--; LN.ask = null; LN.said = ''; } else if (LN.t) return lnGo(LN.t - 1); }
  else if (b.id === 'lnNext') { if (LN.tabs[LN.t][0] === 'see' && LN.k < LN.see.length - 1) lnSee(LN.k + 1); else return lnGo(LN.t + 1); }
  lnDraw();
  // Keep the keyboard where it was: the same button, or the next useful one.
  const same = b.id ? $(b.id) : s.gap !== undefined ? document.querySelector(`#lessonBox [data-gap="${s.gap}"]`) : s.mv !== undefined ? document.querySelector(`#lessonBox [data-mv="${Number(s.mv.split(',')[0]) + Number(s.mv.split(',')[1])},${s.mv.split(',')[1]}"]`) : $('lnNext');
  const to = same && !same.disabled ? same : document.querySelector('#lessonBox .ask button, #lessonBox #lnNext:not(:disabled), #lessonBox #lnRun:not(:disabled)'); if (to) to.focus({ preventScroll: true });
});
