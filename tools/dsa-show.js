#!/usr/bin/env node
// Prints what an author of developer questions needs for one DSA problem file:
//   node tools/dsa-show.js arrays-1.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '../web/courses/dsa/js'), file = path.basename(process.argv[2] || '');
if (!file) { console.log('usage: node tools/dsa-show.js <file>.js'); process.exit(1); }
const ctx = vm.createContext({ console });
const src = ['data.js', 'engine.js', 'algos.js', 'examples.js', 'problems/' + file].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n;\n');
vm.runInContext(src + '\n;globalThis.X = { DSA, BANK };', ctx);
const { DSA, BANK } = ctx.X;
for (const num of Object.keys(DSA.problems)) {
  const w = DSA.problems[num], p = DSA.playable(Number(num)), d = p.presets[0], F = p.run(JSON.parse(JSON.stringify(d)));
  console.log(`\n### ${num}. ${BANK.find(b => b.num === Number(num)).title}\nask: ${w.ask}\nidea: ${w.idea}\ntraps: ${w.traps.join(' / ')}`);
  p.code.forEach((l, i) => console.log(String(i + 1).padStart(3), l));
  console.log(`example 1: ${JSON.stringify(d)} -> ${JSON.stringify(F.res)}\nlines reached after the first frame: ${[...new Set(F.slice(1).map(f => f.line))].join(' ')}`);
}
