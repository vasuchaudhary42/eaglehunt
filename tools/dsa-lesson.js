#!/usr/bin/env node
// Prints full lessons of the DSA course as text, with every listing really run, so a writer or reviewer can read them.
//   node tools/dsa-lesson.js 73 [42 ...]        --data   also the page's own fields: presets, code, idea, traps
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const J = path.join(__dirname, '../web/courses/dsa/js'), ctx = vm.createContext({ console }), load = f => vm.runInContext(fs.readFileSync(path.join(J, f), 'utf8'), ctx, { filename: f });
['data.js', 'engine.js', 'algos.js', 'examples.js'].forEach(load);
for (const d of ['problems', 'lessons']) for (const f of fs.readdirSync(path.join(J, d)).sort()) { try { load(`${d}/${f}`); } catch (e) { console.log(`(${d}/${f} does not load: ${e.message})`); } }
const D = vm.runInContext('DSA', ctx), BANK = vm.runInContext('BANK', ctx), str = JSON.stringify, clone = x => JSON.parse(str(x));
const lines = (code, from = 1) => code.map((l, i) => `   ${String(from + i).padStart(3)}  ${l}`).join('\n');
const mark = (v, c) => (c ? `${v}{${c}}` : String(v));
const ptrs = p => (p.ptrs || []).map(x => `${x.n}@${x.i}`).join(' ');
function panel(p) {
  const L = `   [${p.label || p.t}] `;
  if (p.t === 'arr') return L + p.cells.map(c => mark(c.v, c.c)).join(' ') + '  ' + ptrs(p);
  if (p.t === 'bars') return L + p.vals.map((v, i) => mark(v, p.cls(i))).join(' ') + '  ' + ptrs(p);
  if (p.t === 'water') return L + p.vals.map((v, i) => mark(p.water[i] ? `${v}+${p.water[i]}w` : v, p.cls(i))).join(' ') + '  ' + ptrs(p);
  if (p.t === 'list') return L + `${p.kind || 'list'}: ${p.items.join(' | ') || 'empty'}`;
  if (p.t === 'grid') return L + (p.ch ? `\n        columns: ${p.ch.join(' ')}` : '') + '\n' + p.rows.map((r, i) => `        ${p.rh ? p.rh[i] + ': ' : ''}${r.map(c => mark(c.v === '' ? '_' : c.v, c.c)).join('  ')}`).join('\n');
  if (p.t === 'time') return L + p.items.map(i => mark(`${i.lab || ''}(${i.a}-${i.b})`, i.c)).join(' ');
  if (p.t === 'chain') return L + p.nodes.map((n, i) => `${mark(n.v, n.c)}->${p.next[i]}`).join(' ') + '  ' + ptrs(p);
  return L + p.nodes.map(n => mark(n.v, n.c)).join(' ');
}
const run = (num, code, uses, d) => { const s = D.source(num, code, uses); try { const f = vm.runInContext(`(() => { ${s.src}\n; return ${s.name}; })()`, ctx); ctx.__j = [vm.runInContext(`(${D.callOf(num)})`, ctx), f, clone(d)]; return str(vm.runInContext('__j[0](__j[1], __j[2])', ctx, { timeout: 1000 })); } catch (e) { return 'ERROR ' + e.message; } };
for (const num of process.argv.slice(2).filter(x => /^\d+$/.test(x)).map(Number)) {
  const p = D.problems[num], b = BANK.find(x => x.num === num), L = D.lessons[num], a = D.playable(num); if (!p) { console.log(`no problem ${num}`); continue; }
  console.log(`\n######## ${num}. ${b.title} (${b.diff})`);
  if (process.argv.includes('--data') || !L) {
    console.log(`TASK ${p.full.text.flat().join(' ')}\nLIMITS ${p.full.limits.join('; ')}\nHOW CALLED ${p.call ? String(p.call) : 'no call: the lesson must bring one'}\nCODE\n${lines(a.code)}`);
    a.presets.forEach((d, i) => console.log(`EXAMPLE ${i + 1} ${str(d)} -> ${str(D.truth(num, d))}   ${p.full.notes[i]}`));
    console.log(`IDEA ${p.idea}\nKEY ${p.key}\nCOST ${p.cx}\nTRAPS ${p.traps.join(' / ')}\nFOLLOW ${p.follow || ''}`);
    const F = a.run(clone(a.presets[0])); console.log('ONE PICTURE OF ITS ANIMATION'); F[Math.floor(F.length / 2)].panels.forEach(x => console.log(panel(x)));
  }
  if (!L) { console.log('NO LESSON YET'); continue; }
  const h = L.hand, d = a.presets[h.preset || 0];
  console.log(`\n1 BY HAND  ${h.ask}\n   input ${str(d)}`); if (L.pic) L.pic(d).forEach(x => console.log(panel(x)));
  console.log(`   RIGHT ${str(D.truth(num, d))}: ${h.why}`); h.wrong.forEach(([v, w]) => console.log(`   wrong ${str(v)}: ${w}`));
  L.ideas.forEach((x, i) => { console.log(`\nIDEA ${i + 1}  ${x.name}  [${x.cx.join(' time, ')} space]  ${x.fails ? 'WRONG' : x.slow ? 'SLOW' : (x.but || 'extra memory').toUpperCase()}\n   ${x.say}\n${lines(x.code)}`);
    if (x.fails) console.log(`   on ${str(x.fails.d)} gives ${run(num, x.code, x.uses, x.fails.d)}, right is ${str(D.truth(num, x.fails.d))}`);
    if (x.slow) L.sizes.n.forEach(n => console.log(`   ${n} ${L.sizes.of}: ${x.slow.steps(n)} steps, best ${L.best.steps(n)}`));
    console.log(`   why: ${x.fails ? x.fails.why : x.slow ? x.slow.why : x.extra}\n   KEEP: ${x.learn}`); });
  console.log(`\nKEY IDEA (best: ${L.best.name}, ${L.best.cx.join(' time, ')} space)`);
  L.see().forEach((f, i) => { console.log(`  picture ${i + 1}`); if (f.ask) { console.log(`   ASK (over the picture before) ${f.ask.q}\n     right: ${f.ask.right}   wrong: ${f.ask.wrong.join(' | ')}`); (f.ask.show || []).forEach(x => console.log(panel(x))); } f.panels.forEach(x => console.log(panel(x))); console.log(`   ${f.note}`); });
  console.log('\nTHE CODE'); L.parts.forEach((x, i) => console.log(`  ${i + 1} ${x.name}: ${x.what}\n     why: ${x.why}\n${lines(a.code.slice(x.lines[0] - 1, x.lines[1]), x.lines[0])}`));
  console.log('\nBUILD IT'); if (L.build.gaps) L.build.gaps.forEach(g => console.log(`  line ${g.line} ${g.q}\n     right: ${a.code[g.line - 1].trim()}\n${g.wrong.map((w, i) => `     wrong: ${w}   (${g.why[i]})`).join('\n')}`)); else { L.build.blocks.forEach(([f, t], i) => console.log(`  block ${i}\n${lines(a.code.slice(f - 1, t), f)}`)); L.build.tips.forEach(t => console.log(`  ${t[0]} before ${t[1]}: ${t[2]}`)); }
  console.log('\nSAY IT'); L.say.forEach(x => console.log('  - ' + x));
}
