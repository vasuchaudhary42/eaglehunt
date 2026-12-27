#!/usr/bin/env node
// Rates DSA problem pages and names their weak spots (section 3c of the dsa-course skill):
//   node tools/dsa-rate.js                    every file, one summary line each
//   node tools/dsa-rate.js bs-1.js bs-2.js    these files, one line per problem with a weak spot
// It sees form, not meaning: "no weak spot" does not prove that a page is clear.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

function weakSpots(DSA, num) {
  const p = DSA.playable(num), w = DSA.problems[num], T = DSA.thinks[num] || [], out = [];
  const runs = p.presets.map(d => p.run(JSON.parse(JSON.stringify(d)))), F = runs[0], last = F.length - 1;
  const at = t => t.at === 0 ? Math.min(1, last) : t.at === 'end' ? last : DSA.visit(F, t.at, t.visit);
  const long = T.filter(t => String(t.right).length > Math.max(...t.wrong.map(x => String(x).length))).length;
  if (!w.full) out.push('full');
  if (long > 1) out.push('len' + long);
  if (T.length > 1 && at(T[1]) - at(T[0]) < 2) out.push('bunch');
  if (!F.some((f, i) => i && f.ask)) out.push('nostep');
  if (String(w.cx).split(/\s+/).length <= 6) out.push('cx');
  if (runs.length < 3) out.push('ex');
  if (1 - new Set(F.map(f => f.note)).size / F.length > 0.1) out.push('rep');
  if (F.length < 7) out.push('short');
  if (runs.some(r => r.length > 45)) out.push('longa');
  if (F.filter(f => !(f.vars || []).length).length > F.length / 2) out.push('vars');
  if (F.every(f => (f.panels || []).every(x => x.t === 'list'))) out.push('pic');
  return out;
}
module.exports = { weakSpots };

if (require.main === module) {
  const ROOT = path.join(__dirname, '../web/courses/dsa/js'), ask = process.argv.slice(2).map(f => path.basename(f));
  const ctx = vm.createContext({ console }), load = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  ['data.js', 'engine.js', 'algos.js', 'examples.js'].forEach(load);
  const { DSA, BANK } = vm.runInContext('({ DSA, BANK })', ctx);
  let pages = 0, weak = 0;
  for (const f of fs.readdirSync(path.join(ROOT, 'think')).sort()) {
    if (ask.length && !ask.includes(f)) continue;
    const had = new Set(Object.keys(DSA.problems)); load('problems/' + f); load('think/' + f);
    const rows = Object.keys(DSA.problems).filter(n => !had.has(n)).map(n => [Number(n), weakSpots(DSA, Number(n))]), bad = rows.filter(r => r[1].length);
    pages += rows.length; weak += bad.length;
    console.log(`${f}: ${rows.length} pages, ${bad.length} with weak spots`);
    if (ask.length) bad.forEach(([n, s]) => console.log(`  ${n}. ${BANK.find(b => b.num === n).title}${DSA.problems[n].anim ? ' (animation in algos.js)' : ''}: ${s.join(' ')}`));
  }
  console.log(`${pages} pages, ${weak} with weak spots.`);
  process.exit(weak ? 1 : 0);
}
