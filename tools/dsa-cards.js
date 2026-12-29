#!/usr/bin/env node
// Strategy cards of the DSA course, out of data.js and back (see plan/card-brief.md):
//   node tools/dsa-cards.js out <folder>            one JSON file per topic
//   node tools/dsa-cards.js check <file> [...]      the form of the edited cards
//   node tools/dsa-cards.js in <file> [...]         check, then write the cards back into data.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const D = path.join(__dirname, '../web/courses/dsa/js/data.js'), src = fs.readFileSync(D, 'utf8');
const ctx = {}; vm.createContext(ctx); vm.runInContext(src + '\n;globalThis.X = { BANK, TOPICS, TPL, STRAT };', ctx);
const { BANK, TOPICS, TPL, STRAT } = JSON.parse(JSON.stringify(ctx.X)), [cmd, ...args] = process.argv.slice(2);
const TEXT = ['n', 'when', 'idea', 'ex', 'cx', 'trap'];
function faults(f) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8')), t = TOPICS.find(x => x.id === j.id), out = [];
  if (!t || j.cards.length < t.strat.length) return ['wrong topic, or cards are missing (new cards go at the end)'];
  j.cards.forEach((c, i) => {
    const o = t.strat[i] || c, at = `${j.id} ${i + 1} (${c.n})`;
    for (const k of TEXT) if (typeof c[k] !== 'string' || !c[k].trim()) out.push(`${at}: ${k} is missing`);
    if (!Array.isArray(c.steps) || c.steps.length < 3 || c.steps.length > 6) out.push(`${at}: 3 to 6 steps`);
    for (const k of ['anim', 'tpl']) if ((c[k] ?? null) !== (o[k] ?? null)) out.push(`${at}: ${k} was changed`);
    if (c.tpl && !TPL[c.tpl]) out.push(`${at}: no template ${c.tpl}`);
    for (const [k, v] of [...TEXT.map(k => [k, c[k]]), ...(c.steps || []).map((s, n) => ['step ' + (n + 1), s])]) {
      if (!v) continue;
      if (/\b(utilize|leverage|hence|thus|trivial|obviously|simply|straightforward|aforementioned|whereby)\b/i.test(v)) out.push(`${at}: hard word in ${k}`);
      if (/\b(he|she|his|her|him|himself|herself)\b/i.test(v)) out.push(`${at}: use "they" in ${k}`);
      if (/[\u0900-\u097f]/.test(v)) out.push(`${at}: Hindi in ${k}`);
      if (v.split(/\s+/).length > 70) out.push(`${at}: ${k} is too long`);
      if (k !== 'ex' && !/^step/.test(k)) for (const s of v.split(/[.!?:;]\s+/)) if (s.split(/\s+/).length > 28) out.push(`${at}: a sentence in ${k} has more than 28 words`);
    }
  });
  return out;
}
if (cmd === 'out') {
  fs.mkdirSync(args[0], { recursive: true });
  for (const t of TOPICS) fs.writeFileSync(path.join(args[0], t.id + '.json'), JSON.stringify({ id: t.id, topic: t.n, cards: t.strat.map((c, i) => ({ ...c,
    problems: BANK.filter(p => STRAT[p.num] && STRAT[p.num][0] === t.id && STRAT[p.num][1] === i).map(p => `${p.num}. ${p.title}`), code: c.tpl && TPL[c.tpl] ? TPL[c.tpl].code.split('\n') : [] })) }, null, 1) + '\n');
} else if (cmd === 'check' || cmd === 'in') {
  let bad = 0; for (const f of args) for (const x of faults(f)) { bad++; console.log('FAIL ' + x); }
  if (!bad && cmd === 'in') {
    for (const f of args) { const j = JSON.parse(fs.readFileSync(f, 'utf8')); TOPICS.find(x => x.id === j.id).strat = j.cards.map(({ problems, code, ...c }) => c); }
    fs.writeFileSync(D, src.split('\n').map(l => l.startsWith('const TOPICS=') ? 'const TOPICS=' + JSON.stringify(TOPICS) + ';' : l).join('\n'));
  }
  console.log(bad ? `${bad} faults.` : 'Cards all green.'); process.exit(bad ? 1 : 0);
} else console.log('out <folder> | check <files> | in <files>');
