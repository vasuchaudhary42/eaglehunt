#!/usr/bin/env node
// The problems of one topic of the DSA course, by strategy, with the files that hold them:
//   node tools/dsa-topic.js sw
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.join(__dirname, '../web/courses/dsa/js'), ctx = vm.createContext({ console }), load = f => vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), ctx, { filename: f });
['data.js', 'engine.js', 'algos.js', 'examples.js'].forEach(load); fs.readdirSync(path.join(R, 'topics')).forEach(f => load('topics/' + f)); load('lessons/index.js');
const { TOPICS, BANK, STRAT, DSA } = vm.runInContext('({ TOPICS, BANK, STRAT, DSA })', ctx), t = TOPICS.find(x => x.id === process.argv[2]); if (!t) { console.log('topics: ' + TOPICS.map(x => x.id).join(' ')); process.exit(1); }
const where = {}; for (const f of fs.readdirSync(path.join(R, 'problems'))) for (const m of fs.readFileSync(path.join(R, 'problems', f), 'utf8').matchAll(/^\s*num: (\d+)/gm)) where[m[1]] = f;
const LV = { Easy: 0, Medium: 1, Hard: 2 }; let n = 0; for (const g of t.groups) { console.log(`\n== ${g.n}${g.later ? ' (later)' : ''}`); for (const k of g.s) { console.log(`${k}. ${t.strat[k].n}`); for (const p of BANK.filter(b => STRAT[b.num][0] === t.id && STRAT[b.num][1] === k).sort((a, b) => t.core.includes(b.num) - t.core.includes(a.num) || t.core.indexOf(a.num) - t.core.indexOf(b.num) || LV[a.diff] - LV[b.diff])) { n++; console.log(`   ${t.core.includes(p.num) ? '*' : ' '} ${p.num}. ${p.title} (${p.diff}, on ${p.lists.length} lists${p.prem ? ', premium' : ''})  problems/${where[p.num]}  lessons/${DSA.LESSON_FILE[p.num]}.js`); } } }
console.log(`\n${n} problems. * = core.`);
