#!/usr/bin/env node
// Test script for the DSA handbook. Dev only: it is not shipped to the offline cache.
//
//   node courses/dsa/check.js            run everything
//   node courses/dsa/check.js --seed 7   use another random seed (default 1)
//   node courses/dsa/check.js --file x.js --seeds 60   only the lessons of a file, with the seeds 1 to 60
//   node courses/dsa/check.js --runs 300 random inputs per animation (default 300)
//   node courses/dsa/check.js --file js/problems/arrays.js   check one problem file only
//   node courses/dsa/check.js --strict   also fail when a problem has no page or no strategy
//
// Loads js/data.js, js/engine.js and js/algos.js the way the page does, checks every
// animation against its own `check`, and sends every frame through the renderer.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { weakSpots } = require('../../../tools/dsa-rate.js');

const ROOT = __dirname;   // the course folder: courses/dsa
const arg = (name, dflt) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : dflt; };
const SEED = Number(arg('seed', 1));
const RUNS = Number(arg('runs', 300));
const SEEDS = Number(arg('seeds', 0));   // --seeds 60: only the lessons, each one checked with the seeds 1 to 60

// Small seeded generator, so a failure can be repeated with the same seed.
function seeded(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const clone = d => JSON.parse(JSON.stringify(d));

function loadLibrary() {
  const rnd = seeded(SEED);
  const math = Object.create(Math); math.random = rnd;
  const ctx = vm.createContext({ console, Math: math, JSON });
  // Same files, same order, as index.html loads them. Top-level names are shared, as in a browser.
  const topics = fs.readdirSync(path.join(ROOT, 'js/topics')).filter(f => f.endsWith('.js') && (!process.argv.includes('--file') || f === path.basename(arg('file')))).map(f => 'js/topics/' + f);
  for (const f of ['js/data.js', 'js/engine.js', 'js/algos.js', 'js/examples.js', ...topics]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f, timeout: 30000 });
  vm.runInContext('globalThis.__X = XALG; globalThis.__TPL = TPL; globalThis.__rPanel = rPanel; globalThis.__BANK = BANK; globalThis.__DSA = DSA;', ctx);
  // Templates may use the shared Heap class.
  vm.runInContext(ctx.__TPL.Heap.code + '\n;globalThis.Heap = Heap;', ctx);
  const T = {};
  for (const [k, v] of Object.entries(ctx.__TPL)) T[k] = vm.runInContext(`(() => { ${v.code}\n; return ${k}; })()`, ctx);
  return { algos: ctx.__X, T, rPanel: ctx.__rPanel, ctx };
}


function checkAnimation(a, T, rPanel) {
  const issues = new Set();
  const inputs = (a.presets || []).map(clone);
  for (let i = 0; i < RUNS; i++) inputs.push(a.gen());
  for (const d of inputs) {
    const tag = JSON.stringify(d).slice(0, 140);
    let F;
    try { F = a.run(clone(d)); } catch (e) { issues.add(`run threw "${e.message}" for ${tag}`); continue; }
    if (!F.length) { issues.add('no frames for ' + tag); continue; }
    F.forEach(f => {
      if (!(f.line >= 1 && f.line <= a.code.length)) issues.add(`frame line ${f.line} is outside the code (1..${a.code.length})`);
      if (!f.note) issues.add('frame with an empty note');
      for (const p of f.panels || []) {
        let h = '';
        try { h = rPanel(p); } catch (e) { issues.add(`renderer threw on a "${p.t}" panel: ${e.message}`); continue; }
        if (!h) issues.add(`renderer gave nothing for a "${p.t}" panel`);
        if (/undefined|NaN/.test(h)) issues.add(`"${p.t}" panel "${p.label}" renders undefined or NaN`);
      }
    });
    if (!F[F.length - 1].end) issues.add('last frame is not marked as the end');
    if (a.check) {
      let ok;
      try { ok = a.check.length >= 2 ? a.check(d, F, T) : a.check(d)(F); } catch (e) { issues.add(`check threw "${e.message}" for ${tag}`); continue; }
      if (!ok) issues.add(`wrong answer for ${tag}: got ${JSON.stringify(F.res).slice(0, 80)}`);
    }
  }
  return [...issues];
}

// ---------------------------------------------------------------------------
// Problems (js/problems/*.js)
// ---------------------------------------------------------------------------
const BANNED = /\b(utili[sz]e|leverage|hence|thus|trivial(ly)?|obviously|simply|straightforward|aforementioned|whereby)\b/i;
const words = t => t.trim().split(/\s+/).filter(Boolean).length;
function textIssues(label, t, maxWords) {
  const out = [];
  if (typeof t !== 'string' || !t.trim()) return [`${label} is empty`];
  if (/[ऀ-ॿ]/.test(t)) out.push(`${label} has Hindi text`);
  if (BANNED.test(t)) out.push(`${label} uses a banned word ("${t.match(BANNED)[0]}"): say it plainly`);
  for (const sen of t.split(/(?<=[.!?])\s+/)) if (words(sen) > 28) out.push(`${label} has a sentence over 28 words: "${sen.slice(0, 60)}…"`);
  if (maxWords && words(t) > maxWords) out.push(`${label} is over ${maxWords} words`);
  return out;
}

function loadProblems(ctx, only) {
  const dir = path.join(ROOT, 'js/problems');
  let files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort() : [];
  if (only) files = files.filter(f => only.includes(f));   // one file: do not load its siblings, another author may be mid-write
  const owner = {}, issues = [];
  for (const f of files) {
    const before = new Set(Object.keys(vm.runInContext('DSA.problems', ctx)));
    try { vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: 'js/problems/' + f, timeout: 30000 }); }
    catch (e) { issues.push(`js/problems/${f} does not load: ${e.message}`); continue; }
    for (const k of Object.keys(vm.runInContext('DSA.problems', ctx))) if (!before.has(k)) owner[k] = f;
    const th = path.join(ROOT, 'js/think', f); if (!fs.existsSync(th)) continue;
    const had = new Set(Object.keys(ctx.__DSA.thinks));
    try { vm.runInContext(fs.readFileSync(th, 'utf8'), ctx, { filename: 'js/think/' + f, timeout: 30000 }); } catch (e) { issues.push(`js/think/${f} does not load: ${e.message}`); }
    for (const k of Object.keys(ctx.__DSA.thinks)) if (!had.has(k) && owner[k] !== f) issues.push(`js/think/${f} has problem ${k}, which is not in js/problems/${f}`);
    for (const k of Object.keys(owner)) if (owner[k] === f && !ctx.__DSA.thinks[k]) issues.push(`js/think/${f} has no questions for problem ${k}`);
  }
  return { files: only ? files.filter(f => only.includes(f)) : files, owner, issues };
}

// The quick revision card: one key idea, then a few steps written as "Action: what it does or why", in plain words.
const CODE = /[;{}[\]=<>]|\+\+|--|&&|\|\||\w\(\w*\)/;
function recapIssues(p) {
  const out = textIssues('key', p.key, 26);
  if (!Array.isArray(p.recap) || p.recap.length < 2 || p.recap.length > 5) return out.concat('recap must have 2 to 5 steps');
  p.recap.forEach((x, i) => {
    out.push(...textIssues(`recap[${i}]`, x, 32));
    const at = typeof x === 'string' ? x.indexOf(': ') : -1;
    if (at < 1 || at > x.length - 3) out.push(`recap[${i}] must read "Action: what it does or why"`);
    else if (words(x.slice(0, at)) > 14) out.push(`recap[${i}]: the action before the colon is over 14 words`);
  });
  [p.key, ...p.recap].forEach(x => { if (CODE.test(String(x).replace(/\bO\([^)]*\)/g, ''))) out.push(`the revision card has code in "${String(x).slice(0, 50)}…": say it in words`); });
  return out;
}
// The Examples section: every input must show a readable Input and Output. Answers that js/examples.js
// writes in another form than F.res are compared with answers typed by hand: [problem, preset, output].
const SHOWN = [
  [105, 0, '[3, 9, 20, null, null, 15, 7]'], [105, 1, '[1, 2, 3, 4, 5, null, 6]'], [105, 2, '[1, null, 2, null, 3]'], [236, 0, '5'], [236, 1, '5'], [236, 2, '3'],
  [26, 0, 'k = 4, nums = [0, 1, 2, 3]'], [27, 0, 'k = 5, nums = [0, 1, 3, 0, 4]'], [80, 0, 'k = 5, nums = [1, 1, 2, 2, 3]'], [443, 1, 'k = 4, chars = ["a", "b", "1", "2"]'],
  [160, 0, 'the shared node with value 8'], [160, 1, 'null (no shared node)'], [117, 0, '[1, #, 2, 3, #, 4, 5, 7, #]'], [48, 1, '[[3, 1],\n [4, 2]]'],
  [51, 1, '[["Q"]]'], [739, 0, '[1, 1, 4, 2, 1, 1, 0, 0]'], [743, 2, '-1'],
  [208, 0, 'true|true|false|true|false|false'], [295, 1, '2|2.5|3'], [380, 0, 'true|true|true|true|true|true|false|one of 7, 3'], [155, 0, '3|5|5'], [703, 0, '4|5|5|8|8'],
];
function exampleIssues(p, ctx) {
  const out = [], a = vm.runInContext(`DSA.playable(${p.num})`, ctx); if (!a) return out;
  a.num = p.num;
  const inputs = a.presets.map(clone);
  if (new Set(inputs.map(d => JSON.stringify(d))).size < inputs.length) out.push('two presets are the same');
  for (let i = 0; i < 20; i++) inputs.push(clone(a.gen()));
  inputs.forEach((d, k) => {
    let ex, html;
    try { const F = a.run(clone(d)); ex = ctx.__DSA.example(a, d, F); html = ctx.__DSA.exampleHTML(ex) + ctx.__DSA.exampleLine(ex, false); } catch (e) { out.push(`example text threw "${e.message}" for ${JSON.stringify(d).slice(0, 90)}`); return; }
    if (/undefined|NaN|\[object/.test(html)) out.push(`example text has undefined, NaN or an object for ${JSON.stringify(d).slice(0, 90)}`);
    if (ex.calls ? k < a.presets.length && !ex.calls.some(c => c[1] !== '') : !ex.output || !ex.input.length) out.push(`example without an output for ${JSON.stringify(d).slice(0, 90)}`);
    for (const [num, preset, want] of SHOWN) if (num === p.num && preset === k) { const got = ex.calls ? ex.calls.map(c => c[1]).filter(Boolean).join('|') : ex.output; if (got !== want) out.push(`example ${k + 1} shows ${got}, expected ${want}`); }
  });
  return out;
}

// Developer questions (js/think/*.js). A `proof` is run: the shown code, with the swap made, must give exactly `gives`.
// The full problem statement: what a reader needs to solve it without opening another site.
function fullIssues(p, ctx) {
  const w = p.full, out = []; if (!w) return ['full is missing: the page needs a full problem statement'];
  const a = vm.runInContext(`DSA.playable(${p.num})`, ctx); if (!a) return out;
  const text = (w.text || []).flat(), n = text.reduce((t, x) => t + words(x), 0);
  if (n < 30 || n > 260) out.push(`full.text has ${n} words; it must have 30 to 260`);
  text.forEach((x, i) => out.push(...textIssues(`full.text[${i}]`, x)));
  const ex = ctx.__DSA.example(a, clone(a.presets[0]), a.run(clone(a.presets[0])));
  if (ex.calls) {
    if (!Array.isArray(w.methods) || w.input) out.push('full: a class problem has methods [[call, meaning], ...] and no input');
    else { const have = new Set(w.methods.map(m => m[0].split('(')[0].trim())); ex.calls.forEach(([c]) => { const m = c.replace(/^new /, '').split('(')[0]; if (!have.has(m)) out.push(`full.methods does not describe ${m}`); }); w.methods.forEach((m, i) => out.push(...textIssues(`full.methods[${i}]`, m[1]))); }
  } else {
    const names = ex.input.map(x => x[0]).join(', '), said = (w.input || []).map(x => x[0]).join(', ');
    if (names !== said) out.push(`full.input describes "${said}", the examples show "${names}"`);
    (w.input || []).forEach((x, i) => { if (x.length !== 3) out.push(`full.input[${i}] must be [name, type, meaning]`); else out.push(...textIssues(`full.input[${i}]`, x[2])); });
    if (!Array.isArray(w.output) || w.output.length !== 2) out.push('full.output must be [type, meaning]'); else out.push(...textIssues('full.output', w.output[1]));
  }
  if (!Array.isArray(w.limits) || !w.limits.length) out.push('full.limits is missing');
  if (!Array.isArray(w.notes) || w.notes.length !== a.presets.length) out.push('full.notes needs one explanation per example');
  else w.notes.forEach((x, i) => { out.push(...textIssues(`full.notes[${i}]`, x, 70)); if (words(x) < 6) out.push(`full.notes[${i}] is too short to explain the answer`); });
  if (typeof w.fits !== 'function') return out.concat('full.fits is missing: d => true when d keeps the limits');
  const inputs = a.presets.concat((p.tests || []).map(t => t[0])).map(clone); for (let i = 0; i < RUNS; i++) inputs.push(clone(a.gen()));
  let ok = true; const bad = inputs.find(d => { try { return w.fits(clone(d)) !== true; } catch (e) { ok = false; return true; } });
  if (bad) out.push(`full.fits ${ok ? 'says no' : 'throws'} for ${JSON.stringify(bad).slice(0, 100)}: the limits and the inputs disagree`);
  return out;
}

function thinkIssues(p, ctx) {
  const list = ctx.__DSA.thinks[p.num], out = []; if (!list) return out;
  const a = vm.runInContext(`DSA.playable(${p.num})`, ctx), src = a.code.join('\n'), name = p.fn || (src.match(/^(?:async )?(?:function\*?|class) +(\w+)/m) || [])[1];
  const F = a.run(clone(a.presets[0])), helpers = (p.uses || []).map(u => TPLCODE(ctx, u)).join('\n');
  const exec = (code, run) => {
    try { ctx.__job = run; ctx.__f = vm.runInContext(`(() => { ${helpers}\n${code}\n; return ${name}; })()`, ctx, { timeout: 2000 }); const v = vm.runInContext('__job(__f)', ctx, { timeout: 1000 }); return JSON.stringify(v === undefined ? null : v); }
    catch (e) { return e.code === 'ERR_SCRIPT_EXECUTION_TIMEOUT' ? '"loops"' : e.name === 'SyntaxError' ? 'does not compile: ' + e.message : '"throws"'; }
  };
  if (list.length !== 3) out.push('there must be exactly 3 developer questions');
  if (!list.some(t => t.proof)) out.push('one developer question needs a proof');
  list.forEach((t, i) => {
    const L = `think[${i}]`;
    out.push(...textIssues(L + '.q', t.q, 45), ...textIssues(L + '.why', t.why, 45));
    if (!Array.isArray(t.wrong) || t.wrong.length !== 2) { out.push(L + ' needs exactly 2 wrong answers'); return; }
    const opts = [t.right, ...t.wrong]; opts.forEach(o => out.push(...textIssues(L + ' option', o, 16)));
    if (new Set(opts).size < 3) out.push(L + ' has two equal options');
    if (t.visit && F.filter((f, k) => k > 0 && f.line === t.at).length < t.visit) out.push(`${L}: example 1 runs line ${t.at} fewer than ${t.visit} times`);
    if (t.at !== 0 && t.at !== 'end' && !F.some((f, k) => k > 0 && f.line === t.at)) out.push(`${L}: example 1 never reaches line ${t.at} after its first step`);
    if (!t.proof) return;
    const { swap, run, gives } = t.proof, want = JSON.stringify(gives); let code = src;
    if (swap) { if (src.split(swap[0]).length !== 2) { out.push(`${L}: "${swap[0]}" must stand in the code exactly once`); return; } code = src.replace(swap[0], () => swap[1]); }
    const got = exec(code, run); if (got !== want) out.push(`${L}: the code gives ${got}, the question says ${want}`);
    if (swap) { const plain = exec(src, run); if (plain === '"throws"' || plain.startsWith('does not')) out.push(`${L}: the code as shown on the page does not run on this input`); }
    if (swap && exec(src, run) === want) out.push(`${L}: the change breaks nothing for this input`);
  });
  return out;
}

// Full lessons (js/lessons/*.js). Every listing is run: a wrong idea must be wrong on its input, a slow or bigger one must be
// right everywhere, the finished "build it" task must be right, and every wrong choice in it must fail on some input.
function lessonIssues(num, ctx, rPanel) {
  const D = ctx.__DSA, L = D.lessons[num], p = D.problems[num], out = [], a = D.playable(num);
  const T = (label, t, max) => out.push(...textIssues('lesson ' + label, t, max)), str = JSON.stringify, same = D.sameOf(Number(num));
  const exec = (code, uses, inputs, sure) => {   // null when every answer is right, else what went wrong first
    const s = D.source(num, code, uses); let f, run;
    try { f = vm.runInContext(`(() => { ${s.src}\n; return ${s.name}; })()`, ctx, { timeout: 2000 }); run = vm.runInContext(`(${D.callOf(num)})`, ctx); } catch (e) { return 'does not compile: ' + e.message; }
    for (const d of inputs) { ctx.__job = () => run(f, clone(d)); let v; try { try { v = vm.runInContext('__job()', ctx, { timeout: 500 }); } catch (e) { if (!sure || !/timed out/.test(e.message)) throw e; v = vm.runInContext('__job()', ctx, { timeout: 4000 }); } } catch (e) {   // a busy computer can pause for half a second: code that must be right gets one longer try
      return `${/timed out/.test(e.message) ? 'never ends' : e.message} for ${str(d).slice(0, 80)}`; } const want = D.truth(num, d); if (!same(clone(v === undefined ? null : v), want, d)) return `gives ${str(v)}, not ${str(want)} for ${str(d).slice(0, 80)}`; }
    return null;
  };
  const inputs = D.inputsOf(num, 60);
  if (!p.call && !L.call) return ['lesson.call is missing: how to run the shown code'];
  const bad0 = exec(a.code, undefined, inputs, true); if (bad0) return ['lesson: the page code ' + bad0];
  const h = L.hand || {}; T('hand.ask', h.ask, 30); T('hand.why', h.why, 50);
  const yesNo = typeof D.truth(num, a.presets[h.preset || 0]) === 'boolean';   // a yes/no answer has only one wrong value
  const results = new Set(a.presets.map(d => JSON.stringify(D.truth(num, d))).concat((a.tests || []).map(t => JSON.stringify(t[1])))), two = results.size === 2 && [...results].every(x => x[0] === '"');   // only two texts are possible, as in 649
  if (!Array.isArray(h.wrong) || h.wrong.length < (yesNo || two ? 1 : 2) || h.wrong.length > (yesNo ? 1 : 3)) out.push(`lesson hand.wrong needs ${yesNo ? '1 pair' : '2 or 3 pairs'} [value, why]`);
  else { const d = a.presets[h.preset || 0]; h.wrong.forEach(([v, w], i) => { T(`hand.wrong[${i}]`, w, 40); if (same(clone(v), D.truth(num, d), d)) out.push(`lesson hand.wrong[${i}] is a right answer`); }); if (new Set(h.wrong.map(x => str(x[0]))).size < h.wrong.length) out.push('lesson hand has two equal answers'); }
  if (!Array.isArray(L.ideas) || !L.ideas.length || L.ideas.length > 3) return out.concat('lesson needs 1 to 3 first ideas');
  L.ideas.concat([L.best]).forEach(x => { if (!x || !x.name || x.name.length > 24 || !Array.isArray(x.cx) || x.cx.length !== 2) out.push(`lesson idea "${x && x.name}" needs a name of at most 24 letters and cx [time, space]`); });
  L.ideas.forEach((x, i) => {
    const l = `ideas[${i}]`; T(l + '.say', x.say, 45); T(l + '.learn', x.learn, 25);
    if (x.code.some(c => c.length > 100) || x.code.length > 30) out.push(`lesson ${l}: code is over 30 lines or 100 characters`);
    if ([x.fails, x.slow, x.extra].filter(Boolean).length !== 1) { out.push(`lesson ${l} needs exactly one of fails, slow, extra`); return; }
    if (x.but !== undefined && !(x.extra && typeof x.but === 'string' && x.but && x.but.length <= 40)) out.push(`lesson ${l}: but is a short text (40 characters) and goes with extra only`);
    if (x.fails) { T(l + '.fails.why', x.fails.why, 60); const r = exec(x.code, x.uses, [x.fails.d], true); if (!r) out.push(`lesson ${l} is called wrong, but it is right on its input`); else if (!r.startsWith('gives')) out.push(`lesson ${l} ${r}; it must return a wrong answer, not crash`); }
    else { const r = exec(x.code, x.uses, inputs, true); if (r) out.push(`lesson ${l} ${r}`); T(l + ' why', x.slow ? x.slow.why : x.extra, 45); }
    if (x.slow) { const n = L.sizes && L.sizes.n; if (!Array.isArray(n) || !L.sizes.of || typeof L.best.steps !== 'function') out.push('lesson: a slow idea needs sizes { of, n: [...] } and best.steps'); else { const m = n[n.length - 1], s = x.slow.steps(m), b = L.best.steps(m); if (!(Number.isFinite(s) && s > 5 * b && b > 0)) out.push(`lesson ${l}: ${s} steps is not clearly slower than ${b}`); } }
  });
  const see = L.see(); if (see.length < 3 || see.length > 8) out.push('lesson see needs 3 to 8 pictures');
  if (see.filter(f => f.ask).length < 2) out.push('lesson see needs at least 2 questions');
  see.forEach((f, i) => { T(`see[${i}].note`, f.note, 60); if (f.ask) { T(`see[${i}].ask.q`, f.ask.q, 40); if (!f.ask.right || !Array.isArray(f.ask.wrong) || f.ask.wrong.length !== 2 || new Set([f.ask.right, ...f.ask.wrong]).size < 3) out.push(`lesson see[${i}].ask needs right and 2 different wrong answers`); }
    if (!f.panels || !f.panels.length) out.push(`lesson see[${i}] has no picture`); else for (const pn of f.panels.concat((f.ask && f.ask.show) || [])) { const html = rPanel(pn); if (!html || /undefined|NaN/.test(html)) out.push(`lesson see[${i}]: the picture "${pn.label}" is broken`); } });
  if (see[0].ask && !see[0].ask.show) out.push('lesson see[0]: a question on the first picture needs ask.show, else its own picture gives the answer away');
  see.forEach((f, k) => { if (!f.ask) return; const w = x => (String(x).match(/^(yes|no)\b/i) || [''])[0].toLowerCase(), r = w(f.ask.right), o = f.ask.wrong.map(w);
    if (r && o.length > 1 && o.every(x => x && x !== r)) out.push(`lesson see[${k}]: "${r}" stands alone against ${o.length} times "${o[0]}", so its form gives it away`); });
  const asks = see.filter(f => f.ask && Array.isArray(f.ask.wrong)).map(f => f.ask);
  if (asks.length > 1 && asks.every(q => String(q.right).length > Math.max(...q.wrong.map(w => String(w).length)))) out.push('lesson see: the right answer is the longest one in every question, so it can be guessed');
  const seen = new Set(); let to = 0;
  if (!Array.isArray(L.parts) || L.parts.length < 2 || L.parts.length > 7) out.push('lesson parts needs 2 to 7 blocks');
  else { L.parts.forEach((x, i) => { T(`parts[${i}].what`, x.what, 35); T(`parts[${i}].why`, x.why, 35); if (x.lines[0] <= to) out.push(`lesson parts[${i}] overlaps the block before it`); to = x.lines[1]; for (let n = x.lines[0]; n <= to; n++) seen.add(n); });
    a.code.forEach((c, i) => { if (i && /[A-Za-z0-9]/.test(c.replace(/\/\/.*$/, '')) && !/^\s*}?\s*else\s*{?$/.test(c) && !seen.has(i + 1)) out.push(`lesson parts: code line ${i + 1} is in no block`); }); }
  const b = L.build || {};
  if (b.gaps) { if (b.gaps.length < 2 || b.gaps.length > 4) out.push('lesson build needs 2 to 4 gaps'); const zero = b.gaps.map(() => 0);
    b.gaps.forEach((g, i) => { T(`gap ${i + 1} question`, g.q, 25); if (!Array.isArray(g.why) || g.why.length !== g.wrong.length) { out.push(`lesson gap ${i + 1}: every wrong line needs a why`); return; } g.wrong.forEach((w, k) => { T(`gap ${i + 1} why`, g.why[k], 35); const pick = zero.slice(); pick[i] = k + 1; if (!exec(D.built(a.code, b, pick), undefined, inputs)) out.push(`lesson gap ${i + 1}: "${w}" is never wrong`); }); }); }
  else if (b.blocks) { const n = b.blocks.length; if (n < 3 || n > 5) out.push('lesson build needs 3 to 5 blocks'); else {
    const perms = xs => xs.length < 2 ? [xs] : xs.flatMap((x, i) => perms(xs.filter((_, j) => j !== i)).map(r => [x, ...r])), all = perms(b.blocks.map((_, i) => i)), first = exec(D.built(a.code, b, all[0]), undefined, inputs, true);
    if (first) out.push('lesson build: the right order ' + first);
    const wrong = all.slice(1).filter(o => exec(D.built(a.code, b, o), undefined, inputs)); if (wrong.length < (all.length - 1) / 2) out.push(`lesson build: only ${wrong.length} of ${all.length - 1} other orders fail; use gaps`);
    (b.tips || []).forEach((t, i) => T(`tips[${i}]`, t[2], 35)); wrong.forEach(o => { if (!(b.tips || []).some(([x, y]) => o.indexOf(x) < o.indexOf(y))) out.push(`lesson build: no tip explains the order ${o.join(' ')}`); }); } }
  else out.push('lesson build needs blocks or gaps');
  if (!Array.isArray(L.say) || L.say.length < 3 || L.say.length > 5) out.push('lesson say needs 3 to 5 sentences'); else L.say.forEach((x, i) => T(`say[${i}]`, x, 40));
  return [...new Set(out)];
}

function checkProblem(p, ctx, rPanel) {
  const out = [], bank = ctx.__BANK.find(b => b.num === p.num);
  if (!bank) return [`${p.num} is not in BANK`];
  out.push(...textIssues('ask', p.ask, 45));
  for (const k of ['signals', 'hints', 'steps', 'traps']) { if (!Array.isArray(p[k]) || !p[k].length) out.push(`${k} is missing`); else p[k].forEach((x, i) => out.push(...textIssues(`${k}[${i}]`, x, k === 'hints' ? 40 : 0))); }
  if (Array.isArray(p.hints) && p.hints.length !== 3) out.push('there must be exactly 3 hints');
  if (Array.isArray(p.hints)) p.hints.slice(0, 2).forEach((h, i) => { if (/[;{}]|=>|\w\(\w*\)/.test(h.replace(/\bO\([^)]*\)/g, ''))) out.push(`hints[${i}] contains code; the first two hints must not give the code away`); });
  out.push(...textIssues('idea', p.idea), ...textIssues('cx', p.cx));
  if (p.follow) out.push(...textIssues('follow', p.follow));
  if (ctx.__DSA.thinks[p.num] && ctx.__DSA.playable(p.num)) { const weak = weakSpots(ctx.__DSA, p.num).filter(x => x !== 'full'); if (weak.length) out.push(`weak spots: ${weak.join(' ')} (section 3c of the dsa-course skill)`); }
  out.push(...recapIssues(p), ...exampleIssues(p, ctx), ...fullIssues(p, ctx), ...thinkIssues(p, ctx));
  if (p.anim) {
    if (!ctx.__X.find(a => a.id === p.anim)) return out.concat(`anim "${p.anim}" does not exist`);
    // The typed answers of an older animation: compared with the animation's own answer.
    for (const [d, want] of p.tests || []) { const got = ctx.__DSA.truth(p.num, d); if (!ctx.__DSA.sameOf(p.num)(clone(got), want, d)) out.push(`literal test fails for ${JSON.stringify(d)}: the animation gives ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); }
    return out;
  }
  return out.concat(runIssues(p, ctx, rPanel));
}
// The code against its slow version, and the animation against both. Also used for the famous algorithms.
function runIssues(p, ctx, rPanel) {
  const out = [];
  for (const k of ['fn', 'code', 'call', 'presets', 'gen', 'tests', 'brute', 'run']) if (!p[k]) out.push(`${k} is missing`);
  if (out.some(x => x.endsWith('is missing'))) return out;
  p.code.forEach((ln, i) => { if (ln.length > 92) out.push(`code line ${i + 1} is over 92 characters`); });
  if (p.code.length > 45) out.push('code is over 45 lines');
  let f;
  try { f = vm.runInContext(`(() => { ${(p.uses || []).map(u => TPLCODE(ctx, u)).join('\n')}\n${p.code.join('\n')}\n; return ${p.fn}; })()`, ctx, { timeout: 5000 }); }
  catch (e) { return out.concat(`code does not compile: ${e.message}`); }
  const same = p.same || ((a, b) => JSON.stringify(a) === JSON.stringify(b));
  const safe = fn => { ctx.__job = fn; return vm.runInContext('__job()', ctx, { timeout: 3000 }); };
  const show = v => { try { return JSON.stringify(v).slice(0, 90); } catch (e) { return String(v); } };
  if (p.tests.length < 3) out.push('needs at least 3 literal tests');
  for (const [d, want] of p.tests) {
    try { const got = safe(() => p.call(f, clone(d))); if (!same(got, want, d)) out.push(`literal test fails for ${show(d)}: code gave ${show(got)}, expected ${show(want)}`); }
    catch (e) { out.push(`code threw "${e.message}" on literal test ${show(d)}`); }
    try { const b = safe(() => p.brute(clone(d))); if (!same(b, want, d)) out.push(`brute disagrees with literal test ${show(d)}: ${show(b)} vs ${show(want)}`); } catch (e) { out.push(`brute threw "${e.message}" on ${show(d)}`); }
  }
  const inputs = p.presets.map(d => [clone(d), true]).concat(p.tests.map(t => [clone(t[0]), false]));
  const seen = new Set();
  for (let i = 0; i < RUNS; i++) { let d; try { d = safe(() => p.gen()); } catch (e) { out.push(`gen threw "${e.message}"`); break; } inputs.push([d, false]); seen.add(JSON.stringify(d)); }
  if (seen.size < Math.min(20, RUNS / 4)) out.push(`gen makes only ${seen.size} different inputs in ${RUNS} tries`);
  let asks = 0, fails = 0;
  for (const [d, isPreset] of inputs) {
    if (fails > 3) break;
    const tag = show(d); let want, got, F;
    try { JSON.parse(JSON.stringify(d)); } catch (e) { out.push('an input is not plain JSON'); fails++; continue; }
    try { want = safe(() => p.brute(clone(d))); } catch (e) { out.push(`brute threw "${e.message}" for ${tag}`); fails++; continue; }
    try { got = safe(() => p.call(f, clone(d))); } catch (e) { out.push(`code threw "${e.message}" for ${tag}`); fails++; continue; }
    if (!same(got, want, d)) { out.push(`code is wrong for ${tag}: gave ${show(got)}, brute says ${show(want)}`); fails++; continue; }
    try { F = safe(() => p.run(clone(d))); } catch (e) { out.push(`run threw "${e.message}" for ${tag}`); fails++; continue; }
    if (!F || !F.length) { out.push(`run gave no frames for ${tag}`); fails++; continue; }
    if (!same(F.res, want, d)) { out.push(`animation result is wrong for ${tag}: F.res = ${show(F.res)}, expected ${show(want)}`); fails++; }
    if (isPreset && F.length > 150) out.push(`preset ${tag} makes ${F.length} frames; keep presets under 150`);
    if (F.length > 600) out.push(`${F.length} frames for ${tag}; make gen smaller`);
    if (!F[F.length - 1].end) out.push('last frame is not marked { end: true }');
    F.forEach(fr => {
      const ln = p.code[fr.line - 1];
      if (ln === undefined) out.push(`frame line ${fr.line} is outside the code`);
      else if (!/[A-Za-z0-9]/.test(ln.replace(/\/\/.*$/, ''))) out.push(`frame points at line ${fr.line}, which has no statement ("${ln.trim()}")`);
      if (!fr.note) out.push('frame with an empty note'); else if (fr.note.length > 260) out.push(`note over 260 characters: "${fr.note.slice(0, 50)}…"`);
      if (fr.ask) { asks++; const k = fr.ask; if (!k.q || k.right === undefined || !Array.isArray(k.wrong) || !k.wrong.length) out.push('ask must be { q, right, wrong: [...] }'); else if (new Set([k.right, ...k.wrong].map(String)).size <= k.wrong.length) out.push(`a question has two equal answers for ${tag}: "${k.q}"`); }
      for (const pn of fr.panels || []) { let h = ''; try { h = rPanel(pn); } catch (e) { out.push(`renderer threw on a "${pn.t}" panel: ${e.message}`); continue; } if (!h) out.push(`unknown panel type "${pn.t}"`); if (/undefined|NaN/.test(h)) out.push(`"${pn.t}" panel "${pn.label}" renders undefined or NaN for ${tag}`); }
    });
  }
  if (!asks) out.push('no Predict question: add ask: { q, right, wrong } to at least one frame at a real decision');
  return [...new Set(out)];
}
function TPLCODE(ctx, key) { const t = ctx.__TPL[key]; if (!t) throw new Error('uses: unknown helper ' + key); return t.code; }

// Famous algorithms (js/famous.js, section 3f of the skill).
// The other versions of an algorithm (`more`) are run against the slow answer; the common bug (`bug`) must really give the wrong answer it names.
function moreIssues(x, base, ctx) {
  const out = [], comp = (code, fn, uses) => vm.runInContext(`(() => { ${(uses || []).map(u => TPLCODE(ctx, u)).join('\n')}\n${code}\n; return ${fn}; })()`, ctx, { timeout: 5000 });
  const safe = fn => { ctx.__job = fn; return vm.runInContext('__job()', ctx, { timeout: 3000 }); }, J = v => JSON.stringify(v);
  for (const m of x.more || []) {
    const L = `more "${m.n}"`, call = m.call || base.call, brute = m.brute || base.brute, gen = m.gen || base.gen, tests = m.tests || base.tests, same = m.same || base.same || ((a, b) => J(a) === J(b));
    textIssues(L, m.p, 40).forEach(t => out.push(t)); if (!m.n || m.n.length > 60) out.push(`${L}: needs a name of at most 60 letters`);
    if (!Array.isArray(m.code) || m.code.length > 45 || m.code.some(l => l.length > 92)) { out.push(`${L}: code needs at most 45 lines of 92 characters`); continue; }
    if (!m.fn || !call || !brute || !gen || !tests || tests.length < 3) { out.push(`${L}: needs fn, and call, brute, gen and 3 tests (its own, or those of the animation)`); continue; }
    try {
      const f = comp(m.code.join('\n'), m.fn, m.uses);
      for (const [d, want] of tests) { const got = safe(() => call(f, clone(d))); if (!same(got, want, d)) out.push(`${L}: ${J(d)} gives ${J(got)}, expected ${J(want)}`); }
      for (let i = 0; i < RUNS && out.length < 4; i++) { const d = safe(() => gen()), want = safe(() => brute(clone(d))), got = safe(() => call(f, clone(d))); if (!same(got, want, d)) out.push(`${L}: ${J(d).slice(0, 90)} gives ${J(got)}, the slow way gives ${J(want)}`); }
    } catch (e) { out.push(`${L}: ${e.message}`); }
  }
  const b = x.bug; if (!b) return out;
  const src = (base.code || []).join('\n'), call = b.call || base.call, fn = b.fn || base.fn, uses = [...new Set([...(x.uses || []), ...(base.uses || [])])];
  if (!Array.isArray(b.swap) || src.split(b.swap[0]).length !== 2) return out.concat('bug: swap[0] must stand exactly once in the shown code');
  if (!call || !fn || b.in === undefined) return out.concat('bug: needs `in` (the input), and call and fn when the animation has none');
  if (!b.d || !b.gives || !b.right) return out.concat('bug: needs d, gives and right, as shown to the learner');
  const go = code => { try { const v = safe(() => call(comp(code, fn, uses), clone(b.in))); return typeof v === 'string' ? v : J(v); } catch (e) { return /timed out/.test(e.message) ? 'never ends' : 'an error'; } }, plain = t => String(t).replace(/[\s"]/g, '').replace(/−/g, '-'), good = go(src), wrong = go(src.replace(b.swap[0], () => b.swap[1]));
  if (plain(good) !== plain(b.right)) out.push(`bug: the shown code gives ${good}, but right says ${b.right}`);
  if (plain(wrong) !== plain(b.gives)) out.push(`bug: with the change it gives ${wrong}, but gives says ${b.gives}`);
  if (plain(wrong) === plain(good)) out.push('bug: the change does no harm on this input');
  return out;
}
function famousIssues(ctx, rPanel, all) {
  vm.runInContext('self = globalThis', ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/famous.js'), 'utf8'), ctx, { filename: 'js/famous.js' });
  const list = vm.runInContext('FAMOUS', ctx), bank = new Set(ctx.__BANK.map(b => b.num)), ids = new Set(), out = []; let own = 0;
  for (const x of list) { if (ids.has(x.id) || !/^[a-z0-9-]+$/.test(x.id)) out.push(`${x.id}: the id is used twice or has other signs than a-z, 0-9 and -`); ids.add(x.id); }
  for (const x of list) {
    const bad = t => out.push(`${x.id}: ${t}`);
    for (const [k, max] of [['one', 20], ['when', 30], ['idea', 60], ['why', 45], ['trap', 32], ['say', 32]]) textIssues(k, x[k], max).forEach(bad);
    if (!Array.isArray(x.steps) || x.steps.length < 3 || x.steps.length > 5) bad('needs 3 to 5 steps'); else x.steps.forEach((t, i) => textIssues(`steps[${i}]`, t, 22).forEach(bad));
    if (![1, 2, 3].includes(x.lv) || !x.g || !x.n || !x.t || !x.s) bad('needs g, n, lv 1 to 3, t and s');
    for (const [id, t] of x.vs || []) { if (!ids.has(id) || id === x.id) bad(`vs names "${id}", which is not another algorithm here`); textIssues('vs', t, 18).forEach(bad); }
    for (const n of x.ps || []) if (!bank.has(n)) bad(`problem ${n} is not in the course`);
    if (!(x.ps || []).length && !(x.ext || []).length) bad('needs at least one problem to practise');
    if ([x.num, x.anim, x.own].filter(Boolean).length !== 1) bad('needs exactly one of num, anim and own');
    textIssues('key', x.key, 26).forEach(bad); if (x.first) textIssues('first', x.first, 25).forEach(bad);
    for (const n of x.ps || []) if (!x.pw || !x.pw[n]) bad(`pw has no line for problem ${n}: what does it train here?`); else textIssues(`pw ${n}`, x.pw[n], 14).forEach(bad);
    for (const e of x.ext || []) if (e.length !== 5 || !Number.isInteger(e[0]) || bank.has(e[0]) || !(/^https:\/\/cses\.fi\/problemset\/task\/\d+$/.test(e[3]) ? e[2] === '' : /^(Easy|Medium|Hard)$/.test(e[2]) && /^[a-z0-9-]+$/.test(e[3]))) bad(`ext ${e[0]}: needs [number, title, level, slug, what it trains], and a problem that is not in the course`); else textIssues('ext', e[4], 14).forEach(bad);
    if ((x.ps || []).length + (x.ext || []).length < 3) bad('needs 3 problems to practise (ps and ext together)');
    if (x.go && x.go.slice().sort().join() !== [...(x.ps || []), ...(x.ext || []).map(e => e[0])].sort().join()) bad('go must name every number of ps and ext once, in the order to solve them');
    for (const u of x.uses || []) if (!ctx.__TPL[u]) bad(`uses "${u}", which is not a helper`);
    ctx.__x = x; const base = vm.runInContext('famousAlgo(__x)', ctx) || {};
    moreIssues(x, base, ctx).forEach(bad);
    if (x.own) { own++; runIssues(x.own, ctx, rPanel).forEach(bad); }
    if (!x.own && !all) continue;
    ctx.__x = x; const a = vm.runInContext('famousAlgo(__x)', ctx); if (!a) { bad('its animation was not found'); continue; }
    for (const d of a.presets) { const F = a.run(clone(d)), ex = ctx.__DSA.example(a, d, F), h = ctx.__DSA.exampleHTML(ex) + ctx.__DSA.exampleLine(ex, false); if (/undefined|NaN/.test(h)) bad('its example text shows undefined or NaN'); }
  }
  console.log(`${list.length} algorithms checked, ${own} with their own code.`);
  return out;
}
// Topic pages (js/topics/<id>.js, section 3g of the skill).
const HARD = /\b(monotone|predicate|oracle|dominance|enumerat\w+|contiguous|traverse[sd]?|henceforth)\b/i, PERSON = /\b(he|she|his|her|him|himself|herself)\b/i;
function topicIssues(t, ctx, rPanel) {
  const out = [], say = (l, x, max) => { textIssues(l, x, max).forEach(y => out.push(y)); if (typeof x === 'string') { if (HARD.test(x)) out.push(`${l} uses the hard word "${x.match(HARD)[0]}"`); if (PERSON.test(x)) out.push(`${l}: write "they" for a person`); } };
  if (!Array.isArray(t.strat)) return ['the file js/topics/' + t.id + '.js is missing or does not call DSA.topic'];
  const strat = vm.runInContext('STRAT', ctx), mine = ctx.__BANK.filter(b => strat[b.num][0] === t.id), nums = new Set(mine.map(b => b.num)), XA = ctx.__X, TPL = ctx.__TPL;
  say('sum', t.sum, 60);
  if (!Array.isArray(t.sig) || t.sig.length < 3 || t.sig.length > 6) out.push('sig: 3 to 6 signals'); else t.sig.forEach((x, i) => say(`sig[${i}]`, x, 22));
  if (!Array.isArray(t.traps) || t.traps.length < 1 || t.traps.length > 6) out.push('traps: 1 to 6 notes'); else t.traps.forEach((x, i) => say(`traps[${i}]`, x, 40));
  // cards
  t.strat.forEach((c, i) => {
    const at = `strat[${i}] (${c.n})`;
    say(at + ' cue', c.cue, 12);
    for (const k of ['n', 'when', 'idea', 'ex', 'cx', 'trap']) say(`${at} ${k}`, k === 'ex' ? String(c[k] || '').replace(/[.:;]\s/g, '. ') : c[k], 70);
    if (!Array.isArray(c.steps) || c.steps.length < 3 || c.steps.length > 6) out.push(`${at}: 3 to 6 steps`); else c.steps.forEach((x, n) => say(`${at} step ${n + 1}`, x.replace(/[.:;]\s/g, '. '), 60));
    if (c.go) { const own = mine.filter(b => strat[b.num][1] === t.strat.indexOf(c)).map(b => b.num); if (c.go.length !== own.length || new Set(c.go).size !== own.length || c.go.some(x => !own.includes(x))) out.push(`${at}.go: every problem of this card once (${own.join(', ')})`); }
    if (c.show) {   // the first idea and the better one: both run; a wrong first idea must really give what the page says
      const w = c.show; say(`${at} show.task`, w.task, 25); say(`${at} show.first`, w.first.say, 25); say(`${at} show.best`, w.best.say, 32);
      if ((w.tests || []).length < 3) out.push(`${at} show: 3 or more tests`);
      if (w.steps) {   // the strategy in steps for exactly this code, and one line per problem: what changes there
        if (w.steps.length < 3 || w.steps.length > 5) out.push(`${at} show.steps: 3 to 5`); w.steps.forEach((x, n) => say(`${at} show.steps ${n + 1}`, x, 34)); say(`${at} show.why`, w.why, 32);
        const own = mine.filter(b => strat[b.num][1] === t.strat.indexOf(c)).map(b => b.num); if (own.length ? !own.includes(w.num) : w.num) out.push(`${at} show.num: the problem that the task and the animation are about`); let dr = []; try { dr = w.draw(); } catch (e) { out.push(`${at} show.draw throws: ${e.message}`); } if (!dr.length || dr.length > 5) out.push(`${at} show.draw: 1 to 5 pictures`); dr.forEach(p => { if (/undefined|NaN/.test(rPanel(p))) out.push(`${at} show.draw shows undefined or NaN`); });
        const P = vm.runInContext('DSA.problems', ctx); own.filter(n => n !== w.num).forEach(n => { const ks = (w.keys || {})[n]; if (!ks) return out.push(`${at} show.keys: the lines of problem ${n}`); const pg = P[n], code = pg && (pg.code || (XA.find(a => a.id === pg.anim) || {}).code); if (code) ks.forEach(([a, b]) => { if (!(a >= 1 && a <= b && b <= code.length) || !code[a - 1].trim()) out.push(`${at} show.keys ${n}: lines ${a} to ${b} do not exist`); }); });
        if (!w.aka || w.aka.length > 60) out.push(`${at} show.aka: the name an interviewer uses`);
        if (w.given) say(`${at} show.given`, w.given, 30);
        const D = vm.runInContext('DSA', ctx), pl = w.num && D.playable(w.num);
        if (w.num) try {   // "Run my code" and the animation: the card's example is the first test, and the shown code passes every input
          const f = vm.runInContext(`(() => { ${D.source(w.num, pl.code).src}\n; return ${w.fn}; })()`, ctx, { timeout: 2000 }), same = pl.same || D.sameOf(w.num);
          if (w.args && JSON.stringify(w.args(clone(w.play))) !== JSON.stringify(w.tests[0][0])) out.push(`${at} show.play and args must give tests[0]`);
          const call = w.args ? null : vm.runInContext(`(${w.run ? String(w.run) : D.callOf(w.num)})`, ctx); if (!w.args && typeof call !== 'function') out.push(`${at}: write show.args or show.run, problem ${w.num} has no call`);
          const job = fn => { ctx.__job = fn; const v = vm.runInContext('__job()', ctx, { timeout: 1000 }); return v === undefined ? null : clone(v); };
          const go = args => job(() => { const a = clone(args), v = f(...a); return v === undefined && w.mut ? a[0] : v; }), one = d => (w.args ? go(w.args(clone(d))) : job(() => call(f, clone(d))));
          for (const d of [w.play, ...D.inputsOf(w.num, 60)]) { const got = one(d), want = clone(D.truth(w.num, d)); if (!same(got, want, d)) { out.push(`${at} run: ${JSON.stringify(d)} gives ${JSON.stringify(got)}, not ${JSON.stringify(want)}`); break; } }
          if (!w.args && !same(clone(D.truth(w.num, w.play)), clone(w.tests[0][1]), w.play)) out.push(`${at}: show.play gives ${JSON.stringify(D.truth(w.num, w.play))}, tests[0] says ${JSON.stringify(w.tests[0][1])}`);
          if (w.args) for (const [args, want] of w.tests) { const got = go(args); let ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) try { ok = same(got, want, {}); } catch (e) { /* this problem compares with its input */ } if (!ok) out.push(`${at} run: ${JSON.stringify(args)} gives ${JSON.stringify(got)}, not ${JSON.stringify(want)}`); }
          const F = pl.run(clone(w.play)); if (F.length > 80) out.push(`${at} show.play: ${F.length} steps in the animation, 80 at most`); if (/undefined|NaN/.test(JSON.stringify(D.example(pl, w.play, F)))) out.push(`${at} show.play: the example line shows undefined`);
        } catch (e) { out.push(`${at} run: ${e.message}`); }
        own.filter(n => n !== w.num).forEach(n => w.pw && w.pw[n] ? say(`${at} show.pw ${n}`, w.pw[n], 45) : out.push(`${at} show.pw: a line for problem ${n}`)); Object.keys(w.pw || {}).forEach(n => { if (!own.includes(+n)) out.push(`${at} show.pw: ${n} is not a problem of this card`); });
      }
      for (const lv of [...(w.pics || []), ...(w.picOut ? [w.picOut] : [])]) if (!Array.isArray(lv) || !lv.length) out.push(`${at} show: pics holds trees in level order`); if ((w.pics || []).some(lv => !JSON.stringify(w.tests[0][0]).includes(JSON.stringify(lv)))) out.push(`${at} show: the drawn tree is not the one of tests[0]`);
      if (w.call && !(w.in && w.out)) out.push(`${at} show: with call, write in and out as the learner reads them`); for (const u of w.uses || []) if (!TPL[u]) out.push(`${at} show: no helper ${u}`);
      for (const [name, v] of w.steps && w.num ? [['first', w.first]] : [['first', w.first], ['best', w.best]]) {
        if (v.lines.length > 20 || v.lines.some(x => x.length > 84)) out.push(`${at} show.${name}: at most 20 lines of 84 characters`);
        try { const f = vm.runInContext(`(() => { ${(w.uses || []).map(u => TPL[u].code).join('\n')}\n${v.lines.join('\n')}\n; return ${w.fn}; })()`, ctx, { timeout: 2000 }); (w.tests || []).forEach(([args, want], n) => { const wrong = name === 'first' && v.gives !== undefined; if (wrong && n) return; ctx.__job = () => (w.call ? w.call(f, ...clone(args)) : f(...clone(args))); let got; try { got = JSON.stringify(vm.runInContext('__job()', ctx, { timeout: 1000 })); } catch (e) { if (!wrong) throw e; got = JSON.stringify(/timed out/.test(e.message) ? 'never ends' : 'an error'); } const exp = JSON.stringify(wrong ? v.gives : want); if (got !== exp) out.push(`${at} show.${name}: ${JSON.stringify(args)} gives ${got}, not ${exp}`); if (wrong && exp === JSON.stringify(want)) out.push(`${at} show.first is not wrong here`); }); } catch (e) { out.push(`${at} show.${name}: ${e.message}`); }
      }
    }
    if (c.tpl && !TPL[c.tpl]) out.push(`${at}: no template ${c.tpl}`);
    if (c.anim && !XA.some(a => a.id === c.anim)) out.push(`${at}: no animation ${c.anim}`);
  });
  // learning order and core
  const seen = []; let later = false;
  for (const g of t.groups || []) { if (!g.n || !Array.isArray(g.s) || !g.s.length) out.push('a group needs n and s'); else seen.push(...g.s); if (g.hint) say(`group ${g.n} hint`, g.hint, 12); if (later && !g.later) out.push(`group ${g.n}: a group with later: true comes last`); later = later || !!g.later; }
  if (seen.slice().sort((a, b) => a - b).join() !== t.strat.map((_, i) => i).join()) out.push('groups must name every strategy exactly once');
  const core = new Set(t.core), late = new Set((t.groups || []).filter(g => g.later).flatMap(g => g.s));
  for (const n of core) if (!nums.has(n)) out.push(`core: ${n} is not a problem of this topic`);
  for (const b of mine) if (b.lists.length >= 2 && !core.has(b.num)) out.push(`core: ${b.num} is on ${b.lists.length} lists, so it must be core`);
  t.strat.forEach((c, i) => { const ps = mine.filter(b => strat[b.num][1] === i); if (ps.length && !late.has(i) && !ps.some(b => core.has(b.num))) out.push(`core: strategy ${i} (${c.n}) has no core problem`); });
  // the idea
  if (!Array.isArray(t.idea) || t.idea.length < 3 || t.idea.length > 6) out.push('idea: 3 to 6 parts');
  let pics = 0, total = 0;
  (t.idea || []).forEach((b, i) => {
    const at = `idea[${i}]`; say(`${at}.h`, b.h, 9); (b.p || []).forEach((x, k) => { say(`${at}.p[${k}]`, x, 50); total += words(x); }); if (b.keep) say(`${at}.keep`, b.keep, 26);
    if (!(b.p || b.see || b.table || b.code)) out.push(`${at} is empty`); if ((b.p || []).length > 3) out.push(`${at}: at most 3 paragraphs`);
    if (b.see) { let l = []; try { l = b.see(); } catch (e) { out.push(`${at}.see throws: ${e.message}`); } pics++; if (l.length < 3 || l.length > 9) out.push(`${at}.see: 3 to 9 pictures`); l.forEach((f, k) => { say(`${at}.see[${k}]`, f.note, 45); for (const p of f.panels || []) { let h = ''; try { h = rPanel(p); } catch (e) { out.push(`${at}.see[${k}] cannot be drawn: ${e.message}`); } if (/undefined|NaN/.test(h)) out.push(`${at}.see[${k}] shows undefined or NaN`); } if (!(f.panels || []).length) out.push(`${at}.see[${k}] has no picture`); }); }
    if (b.table) { if (b.table.length < 3 || b.table.length > 9 || b.table.some(r => r.length !== b.table[0].length)) out.push(`${at}.table: 2 to 8 rows of the same width`); b.table.flat().forEach(x => { if (x === '') return; say(`${at}.table`, x, 22); total += words(x); }); }
    if (b.code) { const c = b.code; if (c.lines.length > 18 || c.lines.some(x => x.length > 84)) out.push(`${at}.code: at most 18 lines of 84 characters`); if ((c.tests || []).length < 3) out.push(`${at}.code: 3 or more tests`);
      try { const f = vm.runInContext(`(() => { ${c.lines.join('\n')}\n; return ${c.fn}; })()`, ctx, { timeout: 2000 }); for (const [args, want] of c.tests || []) { ctx.__job = () => f(...clone(args)); const got = vm.runInContext('__job()', ctx, { timeout: 1000 }); if (JSON.stringify(got) !== JSON.stringify(want)) out.push(`${at}.code gives ${JSON.stringify(got)} for ${JSON.stringify(args)}, not ${JSON.stringify(want)}`); } } catch (e) { out.push(`${at}.code: ${e.message}`); } }
  });
  if (!pics) out.push('idea: at least one part with pictures (see)'); if (total > 460) out.push(`idea: ${total} words, at most 460`);
  // chooser
  const TP = vm.runInContext('TOPICS', ctx), hit = new Set();
  const tree = (w, own) => { for (const [k, nd] of Object.entries(w)) { say(`which.${k}`, nd.q, 22); if (nd.o.length < 2 || nd.o.length > 8 + (own ? 0 : 3)) out.push(`which.${k}: 2 to 8 answers`); for (const [x, to] of nd.o) { say(`which.${k} answer`, x, 18); if (typeof to === 'string') { if (!w[to]) out.push(`which.${k} leads to "${to}", which is not there`); continue; } if (to.why) say(`which.${k} why`, to.why, 30); if (to.t) { const tt = TP.find(y => y.id === to.t); if (!tt || (to.s !== undefined && tt.strat && !tt.strat[to.s])) out.push(`which.${k}: no such topic or strategy`); } else if (to.alt) say(`which.${k} alt`, to.alt, 12); else if (own && !t.strat[to.s]) out.push(`which.${k}: no strategy ${to.s}`); else hit.add(to.s); } } };
  if (t.id !== 'found') { if (!t.which || !t.which.start) out.push('which: a tree with a start is needed'); else { tree(t.which, true); t.strat.forEach((c, i) => { if (!late.has(i) && !hit.has(i)) out.push(`which: no answer leads to strategy ${i} (${c.n})`); }); } }
  if (t.id === 'arrays') tree(vm.runInContext('WHICH', ctx), false);
  // quiz
  if (!Array.isArray(t.quiz) || t.quiz.length < 6 || t.quiz.length > 10) out.push('quiz: 6 to 10 questions');
  let long = 0; (t.quiz || []).forEach((q, i) => { const at = `quiz[${i}]`; say(at + '.q', q.q, 40); say(at + '.e', q.e, 50); const o = [q.right, ...(q.wrong || [])]; if (o.length !== 4 || new Set(o).size !== 4) out.push(`${at}: one right and three different wrong answers`); o.forEach(x => say(at + ' option', String(x), 16)); if (o.slice(1).every(x => String(x).length < String(q.right).length)) long++; if (q.code && q.code.some(x => x.length > 84)) out.push(`${at}.code: lines of at most 84 characters`); });
  if (long > (t.quiz || []).length / 2) out.push(`quiz: the right answer is the longest one in ${long} questions, so it can be guessed`);
  return out;
}
function main() {
  const only = process.argv.includes('--file') ? [path.basename(arg('file'))] : null;
  const { algos, T, rPanel, ctx } = loadLibrary();
  let bad = 0, runs = 0;
  if (!only) for (const a of algos) {
    const issues = checkAnimation(a, T, rPanel);
    runs += (a.presets || []).length + RUNS;
    if (issues.length) { bad++; console.log(`FAIL ${a.id} (LC ${a.lc})`); issues.slice(0, 5).forEach(x => console.log('     ' + x)); }
  }
  // Shown code of the older animations: all of it must parse, and the repaired listings must give the animation's answer.
  if (!only) {
    const LISTING = vm.runInContext('LISTING', ctx);
    for (const al of algos) {
      const src = al.code.join('\n'), name = (src.match(/^(?:function|class) +(\w+)/m) || [])[1];
      let f;
      try { f = vm.runInContext(`(() => { ${src}\n; return ${name}; })()`, ctx, { timeout: 5000 }); } catch (e) { if (LISTING[al.id] || /SyntaxError/.test(e.name)) { bad++; console.log(`FAIL ${al.id}: shown code does not compile: ${e.message}`); } continue; }
      if (!LISTING[al.id]) continue;
      for (const d of al.presets) { try { const got = LISTING[al.id](f, clone(d)), want = al.run(clone(d)).res; const norm = v => JSON.stringify(Array.isArray(v) && al.id === 'wsearch2' ? v.slice().sort() : v); if (norm(got) !== norm(want)) { bad++; console.log(`FAIL ${al.id}: shown code gives ${JSON.stringify(got)}, animation gives ${JSON.stringify(want)}`); } } catch (e) { bad++; console.log(`FAIL ${al.id}: shown code threw ${e.message}`); } }
    }
  }
  const lp = loadProblems(ctx, only && /topics\//.test(arg('file')) ? null : only);
  lp.issues.forEach(x => { bad++; console.log('FAIL ' + x); });
  const probs = vm.runInContext('DSA.problems', ctx); let pc = 0, pbad = 0;
  for (const num of Object.keys(probs)) {
    if (SEEDS) break;
    if (only && !only.includes(lp.owner[num])) continue;
    pc++; const issues = checkProblem(probs[num], ctx, rPanel);
    if (issues.length) { pbad++; console.log(`FAIL problem ${num} (${lp.owner[num]})`); issues.slice(0, 8).forEach(x => console.log('     ' + x)); }
  }
  bad += pbad;
  // Lessons: the list in js/lessons/index.js and the files must agree, and every lesson is run.
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/lessons/index.js'), 'utf8'), ctx);
  const where = ctx.__DSA.LESSON_FILE, ldir = path.join(ROOT, 'js/lessons'), have = {}; let lc = 0;
  for (const f of fs.readdirSync(ldir).filter(x => x.endsWith('.js') && x !== 'index.js').sort()) {
    if (only && !only.includes(f.replace(/^(.+-\d+)[b-z]\.js$/, '$1.js'))) continue; const was = new Set(Object.keys(ctx.__DSA.lessons));
    try { vm.runInContext(fs.readFileSync(path.join(ldir, f), 'utf8'), ctx, { filename: 'js/lessons/' + f }); } catch (e) { bad++; console.log(`FAIL js/lessons/${f} does not load: ${e.message}`); continue; }
    for (const n of Object.keys(ctx.__DSA.lessons)) if (!was.has(n)) { have[n] = f.slice(0, -3); lc++; let is; try { is = probs[n] ? lessonIssues(Number(n), ctx, rPanel) : ['there is no such problem']; for (let k = 1; k <= SEEDS && !is.length; k++) { vm.runInContext('Math', ctx).random = seeded(k); is = lessonIssues(Number(n), ctx, rPanel).map(x => `seed ${k}: ${x}`); } } catch (e) { is = ['lesson check threw: ' + e.message]; } if (!only && where[n] !== have[n]) is.push(`js/lessons/index.js says "${where[n]}", the lesson is in "${have[n]}"`); if (is.length) { bad++; console.log(`FAIL lesson ${n} (${f})`); is.slice(0, 10).forEach(x => console.log('     ' + x)); } }
  }
  if (!only) for (const n of Object.keys(where)) if (!have[n]) { bad++; console.log(`FAIL js/lessons/index.js lists problem ${n}, but ${where[n]}.js has no lesson for it`); }
  console.log(`${lc} full lessons checked.`);
  if (!only || only.includes('famous.js')) { const is = famousIssues(ctx, rPanel, !only); is.forEach(x => { bad++; console.log('FAIL famous ' + x); }); }
  let tc = 0;
  for (const t of vm.runInContext('TOPICS', ctx)) { if (only && !only.includes(t.id + '.js')) continue; tc++; const is = topicIssues(t, ctx, rPanel); if (is.length) { bad++; console.log(`FAIL topic ${t.id}`); is.slice(0, only ? 60 : 6).forEach(x => console.log('     ' + x)); if (!only && is.length > 6) console.log(`     and ${is.length - 6} more`); } }
  if (!only || tc) console.log(`${tc} topic pages checked.`);
  const strat = vm.runInContext('STRAT', ctx);
  for (const b of ctx.__BANK) if (!strat[b.num] || strat[b.num][0] !== b.topic) { bad++; console.log(`FAIL problem ${b.num}: its topic in BANK and in STRAT differ`); }
  if (new Set(ctx.__BANK.map(b => b.no)).size !== ctx.__BANK.length) { bad++; console.log('FAIL BANK: a serial number (no) is missing or used twice'); }
  const missing = ctx.__BANK.filter(b => !probs[b.num]), noStrat = ctx.__BANK.filter(b => !strat[b.num]);
  if (!only) {
    console.log(`\n${algos.length} animations, ${Object.keys(T).length} templates, ${runs} runs, seed ${SEED}.`);
    console.log(`Coverage: ${ctx.__BANK.length - missing.length} of ${ctx.__BANK.length} problems have a page; ${ctx.__BANK.length - noStrat.length} have a strategy; ${Object.keys(ctx.__DSA.thinks).length} have developer questions.`);
    if (process.argv.includes('--strict') && (missing.length || noStrat.length)) { bad++; console.log('FAIL --strict: every problem needs a page and a strategy'); }
  }
  console.log(`${pc} problem pages checked, ${pbad} with issues. ${bad ? 'FAILED' : 'All green.'}`);
  process.exit(bad ? 1 : 0);
}
main();
