#!/usr/bin/env node
// Joins finished lesson files: ticks their problems in plan/lessons.md and writes js/lessons/index.js and the registry.
//   node tools/lessons-done.js intervals-1 intervals-2      (no name: only rewrite index.js and the registry from the ticks)
'use strict';
const fs = require('fs'), path = require('path'), C = path.join(__dirname, '../web/courses/dsa'), rd = f => fs.readFileSync(f, 'utf8');
const plan = path.join(C, 'plan/lessons.md'), idx = path.join(C, 'js/lessons/index.js'), reg = path.join(__dirname, '../web/courses/registry.js');
const nums = f => [...rd(path.join(C, 'js/lessons', f + '.js')).matchAll(/^\s*DSA\.lesson\((\d+)/gm)].map(m => +m[1]);
let md = rd(plan); const map = {}; for (const m of rd(idx).matchAll(/(\d+): '([^']+)'/g)) map[m[1]] = m[2];
for (const f of process.argv.slice(2)) for (const n of nums(f)) { map[n] = f; md = md.replace(`- [ ] ${n}. `, `- [x] ${n}. `); }
fs.writeFileSync(plan, md);
const files = [...new Set(Object.values(map))].sort(); let s = rd(idx);
s = s.slice(0, s.indexOf('DSA.LESSON_FILE')) + 'DSA.LESSON_FILE = {\n' + files.map(f => '  ' + Object.keys(map).map(Number).filter(n => map[n] === f).sort((a, b) => a - b).map(n => `${n}: '${f}'`).join(', ') + ',\n').join('') + '};\n';
fs.writeFileSync(idx, s);
fs.writeFileSync(reg, rd(reg).replace(/(      "js\/lessons\/index\.js",\n)(?:      "js\/lessons\/[^\n]+\n)*/, (_, a) => a + files.map(f => `      "js/lessons/${f}.js",\n`).join('')));
console.log(`${Object.keys(map).length} lessons in ${files.length} files. Still open on the list: ${(md.match(/- \[ \]/g) || []).length}.`);
