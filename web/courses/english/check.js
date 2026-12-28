#!/usr/bin/env node
// Check for the English course. Dev only: not shipped (web/.assetsignore).
//
//   node courses/english/check.js            run everything
//   (--seed, --runs and --file are accepted, as tools/check.js passes them to every course, and ignored)
//
// It fails unless: the registry and the plan agree with the week files; every day has all its parts;
// every exercise item passes EN.validate (its own answer is accepted, a "fix" item rejects its wrong
// sentence, tiles can build every accepted answer); each paragraph holds its five words, its pattern
// phrases and its sound words, and is the right length; every id is a valid unit id and unique; no session
// runs past 30 minutes; explanations use plain words; there is no Devanagari text; the engine's own
// self-tests pass; and every script parses.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), { spawnSync } = require('child_process');
const ROOT = __dirname;
let bad = 0;
const fail = m => { bad++; console.log('FAIL ' + m); };
const ok = (cond, m) => { if (!cond) fail(m); };

const EN = require('./js/engine.js');
const PLAN = require('./js/plan.js');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(ROOT, '..', 'registry.js'), 'utf8') + '\n;globalThis.__C = COURSES;', ctx);
const reg = ctx.__C.find(c => c.id === 'english');
const UNIT = /^[a-z0-9][a-z0-9._-]{0,119}$/;
const JARGON = /\b(auxiliar|determiner|copula|participle|conjugat|gerund|infinitive|transitive|predicate|syntax|morpholog|subject-verb)/i;
const LENGTH = n => n <= 8 ? [60, 100] : n <= 16 ? [90, 140] : [110, 170];        // words in a paragraph, by week

/* ---------- plan and registry ---------- */
ok(PLAN.WEEKS.length === 24, `the plan has ${PLAN.WEEKS.length} weeks, not 24`);
ok(PLAN.dayOf(24, 6) === EN.TOTAL_DAYS, 'the plan and the engine disagree on the number of days');
ok(Boolean(reg), 'registry has no english entry');

const weekFile = n => `js/weeks/w${String(n).padStart(2, '0')}.js`;
for (const w of PLAN.WEEKS) {
  ok(w.patterns.length >= 2 && w.sounds.length >= 1 && w.talk, `plan week ${w.n}: needs patterns, sounds and a talk opener`);
  const f = weekFile(w.n), there = fs.existsSync(path.join(ROOT, f));
  if (!w.ready) { ok(!there, `${f} exists but the plan says week ${w.n} is not ready`); continue; }
  if (!there) { fail(`plan says week ${w.n} has ${w.ready} days, but ${f} is missing`); continue; }
  if (reg) ok(reg.files.includes(f), `registry does not list ${f}`);
  const W = require('./' + f);
  ok(W.n === w.n, `${f}: n is ${W.n}`);
  ok(W.days.length === w.ready, `${f}: ${W.days.length} days, the plan says ${w.ready}`);
  W.days.forEach((d, i) => ok(d.n === PLAN.dayOf(w.n, i + 1), `${f}: day ${i + 1} has n ${d.n}, expected ${PLAN.dayOf(w.n, i + 1)}`));
  const text = fs.readFileSync(path.join(ROOT, f), 'utf8');
  ok(!/[ऀ-ॿ]/.test(text), `${f}: contains Devanagari text (the course is English only)`);
  EN.addWeek(w.n, W);
}

/* ---------- every day ---------- */
const str = v => typeof v === 'string' && v.trim().length > 0;
const has = (hay, needle) => (' ' + EN.norm(hay) + ' ').includes(' ' + EN.norm(needle) + ' ');
const wordIds = new Set(), itemIds = new Set();
const plainWords = [];
function checkItem(it, where) {
  for (const p of EN.validate(it)) fail(`${where} (${it.id}): ${p}`);
  ok(UNIT.test('x.' + it.id), `${where}: "${it.id}" is not a valid unit id`);
  ok(!itemIds.has(it.id), `${where}: id ${it.id} is used twice`); itemIds.add(it.id);
  for (const k of ['why', 'yes', 'no']) if (it[k]) plainWords.push([`${where} (${it.id}) ${k}`, it[k]]);
  if (it.t === 'order') ok(!EN.shuffle(it.tiles, it.id).every((v, i) => v === i), `${where} (${it.id}): the tiles are shown already in order`);
}
// A writing task: its own model answer must pass every check, and a bad text must not.
function checkWrite(w, where, unit) {
  if (!w) { fail(`${where}: no writing task`); return; }
  ok(str(w.title) && str(w.ask) && str(w.model) && Number.isInteger(w.min) && w.min >= 2, `${where}: needs title, ask, model and min`);
  ok(UNIT.test(unit), `${where}: "${unit}" is not a valid unit id`);
  (w.need || []).forEach(c => ok(str(c.label) && (Array.isArray(c.any) || Array.isArray(c.start) || str(c.re)), `${where}: a check needs a label and any, start or re`));
  (w.avoid || []).forEach(c => ok(str(c.label) && (Array.isArray(c.any) || Array.isArray(c.begins)), `${where}: an avoid check needs a label and any or begins`));
  const r = EN.checkWriting(w, w.model || '');
  r.checks.filter(c => !c.ok).forEach(c => fail(`${where}: the model answer fails its own check "${c.text}"`));
  ok(!EN.checkWriting(w, 'ok').ok, `${where}: a one-word text passes the checks`);
  plainWords.push([`${where} ask`, w.ask || '']);
}
let days = 0, items = 0;
const LONG = ['build', 'upgrade', 'role'];
for (const day of Object.values(EN.DAYS)) {
  days++;
  const D = `day ${day.n}`, s = day.story, p = day.pattern, parsed = EN.parseStory(s), [lo, hi] = LENGTH(day.week);
  ok(str(day.title), `${D}: no title`);
  // story
  ok(str(s.title) && Array.isArray(s.text) && s.text.length >= 5, `${D}: the story needs a title and 5 or more sentences`);
  ok(parsed.words.length >= lo && parsed.words.length <= hi, `${D}: the paragraph has ${parsed.words.length} words; week ${day.week} needs ${lo} to ${hi}`);
  ok(parsed.marks >= parsed.words.length / 9, `${D}: too few pause marks (${parsed.marks} for ${parsed.words.length} words)`);
  ok(parsed.words.filter(w => w.strong).length >= s.text.length, `${D}: mark at least one strong word per sentence on average`);
  ok(!/\*\s|\|\S|\S\|/.test(s.text.join(' ')), `${D}: a "*" must touch its word and a "|" must stand alone`);
  (s.names || []).forEach(n => ok(has(parsed.plain, n), `${D}: name "${n}" is not in the paragraph`));
  ok(s.questions.length === 2, `${D}: the story needs exactly 2 questions`);
  s.questions.forEach(q => checkItem(q, `${D} story`));
  // pattern
  for (const k of ['id', 'name', 'short', 'from', 'wrong', 'right']) ok(str(p[k]), `${D}: pattern has no ${k}`);
  ok(has(parsed.plain, p.from.replace(/"/g, '')) || p.from.split('"').filter(x => x.trim()).every(x => has(parsed.plain, x)), `${D}: pattern.from is not in the paragraph`);
  ok(Array.isArray(p.inText) && p.inText.length >= 3, `${D}: the paragraph must use the pattern 3 or more times (pattern.inText)`);
  (p.inText || []).forEach(x => ok(has(parsed.plain, x), `${D}: pattern phrase "${x}" is not in the paragraph`));
  ok(Array.isArray(p.points) && p.points.length >= 2 && p.points.length <= 5, `${D}: 2 to 5 pattern points`);
  (p.points || []).forEach((x, i) => plainWords.push([`${D} point ${i + 1}`, x]));
  const a = p.anim || {};
  ok(a.kind === 'frames' && Array.isArray(a.frames) && a.frames.length >= 2, `${D}: the animation needs kind "frames" and 2 or more frames`);
  (a.frames || []).forEach((f, i) => {
    ok(str(f.tab) && str(f.say) && str(f.note) && Array.isArray(f.blocks) && f.blocks.length >= 2, `${D}: animation frame ${i + 1} needs tab, say, note and blocks`);
    (f.blocks || []).forEach(b => ok(a.labels && str(a.labels[b[0]]) && str(b[1]), `${D}: animation frame ${i + 1}: block "${b[0]}" has no label or no text`));
    ok(new Set((f.blocks || []).map(b => b[0])).size === (f.blocks || []).length, `${D}: animation frame ${i + 1} uses a block twice`);
    ok(EN.same(f.say.replace(/n't\b/g, ' not'), (f.blocks || []).map(b => b[1]).join(' ')) || EN.same(f.say, (f.blocks || []).map(b => b[1]).join(' ')), `${D}: animation frame ${i + 1}: "say" does not match its blocks`);
    plainWords.push([`${D} animation note ${i + 1}`, f.note || '']);
  });
  ok(Number.isInteger(p.predict.show) && p.predict.show >= 0 && p.predict.show < (a.frames || []).length, `${D}: predict.show is not a frame`);
  checkItem(p.predict, `${D} predict`);
  ok(p.drills.length === 10, `${D}: ${p.drills.length} drills, not 10`);
  ok(new Set(p.drills.map(k => k.t)).size >= 4, `${D}: the drills use fewer than 4 exercise types`);
  p.drills.forEach(k => { ok(/^k\d\d$/.test(k.k || ''), `${D}: drill key "${k.k}" must look like k01`); checkItem(k, `${D} drill`); });
  // use it: the long types (build, upgrade, role)
  if (day.use !== undefined) {
    ok(Array.isArray(day.use) && day.use.length >= 1 && day.use.length <= 3, `${D}: use holds 1 to 3 items`);
    (day.use || []).forEach(it => {
      ok(LONG.includes(it.t), `${D} use (${it.id}): type must be ${LONG.join(', ')}`);
      checkItem(it, `${D} use`);
      if (it.t === 'build') ok(!it.steps.some((st, k) => k > 0 && EN.same(st.answers[0], it.steps[k - 1].answers[0])), `${D} use (${it.id}): two steps say the same`);
      const text = JSON.stringify(it);
      ok(!/—/.test(text), `${D} use (${it.id}): contains an em dash: use a colon or a full stop`);
      ok(!/\b(first|second|third|last) (option|answer|choice)\b/i.test(text), `${D} use (${it.id}): names an option by its place`);
      if (it.t === 'role') it.turns.forEach((tn, k) => { plainWords.push([`${D} use (${it.id}) turn ${k + 1} ask`, tn.ask]); ok(EN.norm(tn.they).split(' ').length <= 40, `${D} use (${it.id}) turn ${k + 1}: their line is longer than 40 words`); });
      if (it.t === 'upgrade') plainWords.push([`${D} use (${it.id}) ask`, it.ask]);
    });
  }
  // words
  ok(day.words.length === 5, `${D}: ${day.words.length} words, not 5`);
  for (const w of day.words) {
    const X = `${D} word "${w.w}"`;
    ok(/^[a-z0-9][a-z0-9-]*$/.test(w.id || ''), `${X}: bad id`);
    ok(!wordIds.has(w.id), `${X}: id used twice in the course`); wordIds.add(w.id);
    ok(UNIT.test('w.' + w.id), `${X}: not a valid unit id`);
    for (const k of ['w', 'pos', 'means']) ok(str(w[k]), `${X}: no ${k}`);
    ok(Array.isArray(w.syl) && w.syl.join('').toLowerCase() === w.w.toLowerCase().replace(/[^a-z]/g, ''), `${X}: the syllables do not spell the word`);
    ok(Number.isInteger(w.stress) && w.stress >= 0 && w.stress < (w.syl || []).length, `${X}: stress is not a syllable`);
    ok(Array.isArray(w.ex) && w.ex.length === 2 && w.ex.every(e => [w.w].concat(w.forms || []).some(f => has(e, f))), `${X}: needs 2 example sentences that use the word`);
    ok(Array.isArray(w.with) && w.with.length >= 2, `${X}: needs 2 or more word partners`);
    ok(w.trap && str(w.trap.wrong) && str(w.trap.right) && str(w.trap.note) && !EN.same(w.trap.wrong, w.trap.right), `${X}: needs a trap with wrong, right and note`);
    ok([w.w].concat(w.forms || []).some(f => has(parsed.plain, f)), `${X}: the word is not in the day's paragraph`);
    ok(w.review.length >= 2, `${X}: needs 2 or more review items`);
    [w.quiz].concat(w.review).forEach(it => { checkItem(it, X); if (it.t === 'stress') ok(it.answer === w.stress && it.syl.join() === w.syl.join(), `${X}: a stress item disagrees with the word`); });
    plainWords.push([`${X} means`, w.means], [`${X} note`, w.trap ? w.trap.note : '']);
  }
  // sound
  const so = day.sound;
  ok(Boolean(so.def), `${D}: sound "${so.id}" is not defined in the week's sounds`);
  const kind = so.def ? so.def.kind || 'pair' : 'pair', MIXED = ['choose', 'hear', 'stress'];
  if (kind === 'line') {
    for (const k of ['name', 'lead', 'how', 'feel']) ok(str(so.def[k]), `${D}: sound ${so.id} has no ${k}`);
    const L = so.def.lines;
    ok(Array.isArray(L) && L.length >= 3 && L.length <= 5, `${D}: a line sound needs 3 to 5 lines`);
    (L || []).forEach((x, i) => {
      const toks = String(x.text || '').split(/\s+/).filter(Boolean);
      ok(str(x.text), `${D}: sound ${so.id} line ${i + 1} has no text`);
      ok(toks.every(t => t === '|' || !/[|]/.test(t)), `${D}: sound ${so.id} line ${i + 1}: a | must stand alone`);
      ok(toks.every(t => !/^[*~]$/.test(t) && !/.[*~]/.test(t)), `${D}: sound ${so.id} line ${i + 1}: a * or ~ must touch the start of its word`);
      ok(toks.some(t => t[0] === '*'), `${D}: sound ${so.id} line ${i + 1} needs one strong word or more`);
      ok(x.end === undefined || x.end === 'up' || x.end === 'down', `${D}: sound ${so.id} line ${i + 1}: end is 'up' or 'down'`);
      ok(x.note === undefined || str(x.note), `${D}: sound ${so.id} line ${i + 1}: an empty note`);
    });
    ok(so.pairs.length >= 6 && so.pairs.every(x => MIXED.includes(x.t)), `${D}: a line sound needs 6 or more choose, hear or stress items`);
    const cs = so.pairs.filter(x => x.t === 'choose' && x.options.length === 2);
    if (cs.length >= 4) ok(Math.abs(cs.filter(x => x.answer === 0).length - cs.length / 2) <= 1, `${D}: the two-way choose items lean to one side`);
  } else if (kind === 'stress') {
    for (const k of ['name', 'lead', 'how', 'feel']) ok(str(so.def[k]), `${D}: sound ${so.id} has no ${k}`);
    ok(Array.isArray(so.def.words) && so.def.words.length >= 3 && so.def.words.every(x => str(x.w) && Array.isArray(x.syl) && x.syl.join('').toLowerCase() === x.w.toLowerCase() && Number.isInteger(x.stress) && x.stress < x.syl.length), `${D}: sound ${so.id} needs 3 or more example words with syllables and stress`);
    const st = so.pairs.filter(x => x.t === 'stress');
    ok(so.pairs.length >= 6 && st.length >= 4 && so.pairs.every(x => MIXED.includes(x.t)), `${D}: a stress sound needs 6 or more items, 4 or more of them tap-the-strong-part`);
    ok(st.some(x => x.answer !== 0), `${D}: every stress item has the strong part first; add words where it is later`);
    st.forEach(x => ok(has(parsed.plain, x.w), `${D}: stress word "${x.w}" is not in the paragraph`));
  } else {
    if (so.def) for (const side of ['a', 'b']) for (const k of ['key', 'label', 'mouth', 'how', 'feel']) ok(str(so.def[side] && so.def[side][k]), `${D}: sound ${so.id}.${side} has no ${k}`);
    if (so.def) for (const side of ['a', 'b']) ok(EN.MOUTH_IDS.includes(so.def[side] && so.def[side].mouth), `${D}: sound ${so.id}.${side}: mouth must be one of ${EN.MOUTH_IDS.join(', ')}`);
    const hr = so.pairs.filter(x => x.t === 'hear');
    ok(so.pairs.length >= 6 && hr.length >= 4 && so.pairs.every(x => MIXED.includes(x.t)), `${D}: the sound needs 6 or more items, 4 or more of them listen-and-choose pairs`);
    ok(Math.abs(hr.filter(x => x.answer === 0).length - hr.length / 2) <= 1, `${D}: the sound pairs lean to one side`);
  }
  ok(str(so.tip), `${D}: sound has no tip`);
  ok((so.say || []).length >= 2, `${D}: the sound needs 2 or more things to say`);
  ok(Array.isArray(so.inText) && so.inText.length >= (kind === 'line' ? 5 : 8), `${D}: the paragraph must hold the sound ${kind === 'line' ? 5 : 8} or more times (sound.inText)`);
  (so.inText || []).forEach(x => ok(has(parsed.plain, x), `${D}: sound word "${x}" is not in the paragraph`));
  so.pairs.concat(so.say || []).forEach(x => checkItem(x, `${D} sound`));
  // speak
  const sp = day.speak;
  ok(str(sp.title) && str(sp.intro) && str(sp.model) && Number.isInteger(sp.secs), `${D}: speak needs title, intro, model and secs`);
  ok(Array.isArray(sp.checklist) && sp.checklist.length >= 2 && sp.checklist.length <= 4, `${D}: speak needs a checklist of 2 to 4 lines`);
  ok(Boolean(sp.frames) !== Boolean(sp.ask), `${D}: speak needs either frames or ask`);
  (sp.frames || []).flat().filter(x => x && x.slot).forEach(x => ok(UNIT.test('l.' + x.slot), `${D}: speak slot "${x.slot}" is not a valid id`));
  (sp.ask || []).forEach(x => ok(str(x.q) && str(x.yes) && str(x.no), `${D}: each speak question needs q, yes and no`));
  // write
  checkWrite(day.write, `${D} write`, 't.' + day.id);
  // time
  const t = EN.dayTime(day, 12);
  ok(t.total <= 30 * 60, `${D}: the session takes about ${Math.round(t.total / 60)} minutes with a full warm-up; the limit is 30`);
  items += itemIds.size;
}
/* ---------- checkpoints ---------- */
for (const [n, W] of Object.entries(EN.WEEKS)) {
  if (W.days.length < 6) continue;
  const c = W.check, X = `week ${n} checkpoint`;
  if (!c) { fail(`${X}: a week with six days needs a check block`); continue; }
  ok(str(c.title) && str(c.mission), `${X}: needs a title and a mission`);
  checkWrite(c.piece, `${X} piece`, 't.c' + String(n).padStart(2, '0'));
  const list = EN.checkItems(W);
  ok(list.length >= 20 && list.every(Boolean) && new Set(list.map(x => x.id)).size === list.length, `${X}: the test needs 20 or more different items, it has ${list.length}`);
  ok(UNIT.test(EN.checkKey(Number(n))), `${X}: bad unit id`);
}

/* ---------- the long types across a week: build or upgrade on days 1 to 5, a role-play every week ---------- */
for (const [n, W] of Object.entries(EN.WEEKS)) {
  if (W.days.length < 6) continue;
  W.days.slice(0, 5).forEach(d => ok((d.use || []).some(it => it.t === 'build' || it.t === 'upgrade'), `week ${n}, day ${d.n}: needs a build or an upgrade item (day.use)`));
  ok(W.days.some(d => (d.use || []).some(it => it.t === 'role')), `week ${n}: needs a role-play (a role item in one day's use)`);
}

/* ---------- the time lines of the tense patterns (js/timelines.js) ---------- */
{
  const T = require('./js/timelines.js'), ids = new Set(Object.values(EN.DAYS).map(d => d.pattern.id));
  const TENSES = ['he-works', 'now-or-always', 'past-ed', 'was-doing', 'have-or-did', 'been-doing', 'story-had', 'will-going', 'plan-ing'];
  for (const [id, a] of Object.entries(T)) {
    ok(ids.has(id), `time line ${id}: no day has a pattern with this id`);
    ok(a.kind === 'time', `time line ${id}: kind must be time`);
    EN.checkAnim(a).forEach(m => fail(`time line ${id}: ${m}`));
    (a.frames || []).forEach((f, i) => plainWords.push([`time line ${id} note ${i + 1}`, f.note || '']));
    ok(!/—/.test(JSON.stringify(a)), `time line ${id}: contains an em dash`);
  }
  TENSES.forEach(id => ok(T[id], `time line: the tense pattern ${id} has no time line`));
  if (reg) ok(reg.files.includes('js/timelines.js'), 'registry does not list js/timelines.js');
  console.log(`Time lines: ${Object.keys(T).length} tense patterns.`);
}

/* ---------- the first check (js/diag.js) ---------- */
{
  const G = require('./js/diag.js');
  const all = EN.addItems('g0.e', G.errors, 'diag').concat(EN.addItems('g0.w', G.words, 'diag'), EN.addItems('g0.s', G.sounds, 'diag'), EN.addItems('g0.t', G.stress, 'diag'));
  all.forEach(it => checkItem(it, 'first check'));
  ok(G.errors.length >= 16 && G.errors.every(x => Array.isArray(x.p) && PLAN.WEEKS[x.p[0] - 1] && PLAN.WEEKS[x.p[0] - 1].patterns[x.p[1]]), 'first check: every error item must name a pattern of the plan as p: [week, index]');
  G.errors.forEach(it => EN.patternDays(it.p[0], it.p[1]).forEach(d => { const day = EN.day(d); ok(!day || day.week === it.p[0], `first check ${it.id}: pattern [${it.p}] maps to day ${d}, which is not in week ${it.p[0]}`); }));
  {
    const known = EN.knownDays(G.errors, G.errors.filter(it => it.p[0] !== 1).map(it => it.id));
    ok(known.has(1) && known.has(6) && !known.has(7) && !known.has(55), 'engine: knownDays marks the days of the patterns answered right, and only those');
    ok(EN.knownDays(G.errors, G.errors.map(it => it.id)).size === 0 && EN.knownDays(G.errors, null).size >= 30, 'engine: knownDays with all missed, or none');
  }
  ok(G.sounds.every(x => x.t === 'hear' && str(x.name)) && G.stress.every(x => x.t === 'stress'), 'first check: sounds are hear items with a name; stress items are stress items');
  const gp = EN.parseStory(G.story);
  ok(gp.words.length >= 60 && gp.words.length <= 110 && gp.marks >= gp.words.length / 9, `first check: the paragraph has ${gp.words.length} words and ${gp.marks} pause marks`);
}

/* ---------- the grammar handbook (js/grammar.js) ---------- */
{
  const G = require('./js/grammar.js'), seen = new Set();
  let topics = 0, gItems = 0;
  ok(Array.isArray(G.groups) && G.groups.length >= 1 && G.groups.every(g => str(g.name) && Array.isArray(g.topics) && (g.topics.length || (g.coming || []).length)), 'handbook: every group needs a name and topics');
  for (const g of G.groups) for (const c of g.coming || []) { ok(str(c.id) && str(c.name), `handbook: a coming topic needs id and name`); ok(!seen.has(c.id), `handbook: ${c.id} is both written and coming`); seen.add(c.id); }
  for (const g of G.groups) for (const t of g.topics) {
    topics++;
    ok(!seen.has(t.id), `handbook: topic id ${t.id} is used twice`); seen.add(t.id);
    ok(UNIT.test(EN.topicKey(t.id)), `handbook: ${t.id} is not a valid unit id`);
    EN.checkTopic(t).forEach(m => fail(`handbook ${t.id}: ${m}`));
    EN.addItems(`gr.${t.id}.`, t.practice || [], 'grammar').forEach(it => { ok(!itemIds.has(it.id), `handbook: id ${it.id} is used twice`); itemIds.add(it.id); gItems++; });
  }
  ok(!/[ऀ-ॿ]/.test(fs.readFileSync(path.join(ROOT, 'js/grammar.js'), 'utf8')), 'handbook: contains Devanagari text');
  // The grammar course (v: 2 topics): built from content/english/grammar/, links that resolve, a glossary for its terms.
  const built = require(path.join(ROOT, '../../../tools/build-grammar.js')).build();
  built.problems.forEach(m => fail(`grammar source: ${m}`));
  ok(built.text === fs.readFileSync(path.join(ROOT, 'js/grammar.js'), 'utf8'), 'grammar.js is out of date: run node tools/build-grammar.js');
  ok(G.terms && typeof G.terms === 'object' && Object.values(G.terms).every(str), 'grammar: the glossary (terms) is missing or has an empty entry');
  const allT = G.groups.flatMap(g => g.topics), tIds = new Set(allT.map(t => t.id).concat(G.groups.flatMap(g => (g.coming || []).map(c => c.id))));
  const LL = require('./js/lists.js'), BB = fs.existsSync(path.join(ROOT, 'js/books.js')) ? require('./js/books.js') : [];
  const listIds = new Set((Array.isArray(LL) ? LL : LL.lists || []).map(l => l.id)), unitIds = new Set((Array.isArray(BB) ? BB : BB.books || []).flatMap(b => (b.parts || []).flatMap(pt => (pt.units || []).map(u => u.id))));
  let v2 = 0, v2Items = 0;
  for (const t of allT.filter(x => x.v === 2)) {
    v2++; v2Items += t.practice.length;
    (t.needs || []).forEach(id => ok(tIds.has(id) && id !== t.id, `grammar ${t.id}: needs "${id}", which is not a topic`));
    ((t.when || {}).no || []).forEach(x => ok(tIds.has(x.t), `grammar ${t.id}: when.no points to "${x.t}", which is not a topic`));
    (t.see || []).forEach(x => { const [k, id] = x.split(':'); ok(k === 't' ? tIds.has(id) : k === 'l' ? listIds.has(id) : unitIds.has(id), `grammar ${t.id}: see "${x}" does not exist`); });
  }
  // Topics taught in steps: enough practice for each step, no marks where the page does not draw them, and no sentence
  // that one topic marks wrong (not as a habit) while a topic shows it as right.
  {
    const key = x => EN.norm(String(x).replace(/\*/g, '')).replace(/[.?!]/g, ''), wrong = new Map(), right = [];
    for (const t of allT.filter(x => x.steps)) {
      const adv = t.advPractice || [], mark = (x, where) => wrong.set(key(x), `${t.id} ${where}`), show = (x, where) => { if (/^[^a-z]*[A-Z]/.test(x)) right.push([key(x), x, `${t.id} ${where}`]); };   // a part of a sentence is not compared
      t.practice.forEach((x, i) => {
        if (!adv.includes(i + 1) && !(x.step >= 1 && x.step <= t.steps.length)) fail(`grammar ${t.id}: question ${i + 1} has no step and is not in advPractice`);
        if (x.t === 'fix') { mark(x.wrong, `question ${i + 1}`); x.answers.forEach(y => show(y, `question ${i + 1}`)); }
      });
      t.steps.forEach((x, i) => {
        const at = `step ${i + 1}`, n = t.practice.filter((q, k) => q.step === i + 1 && !adv.includes(k + 1)).length;
        if (n < 3) fail(`grammar ${t.id}: ${at} has ${n} practice questions, not 3 or more`);
        if (/\*/.test(JSON.stringify([x.name, x.try, x.not || '']))) fail(`grammar ${t.id}: ${at}: *word* is not drawn in a name, a quick check or "not"`);
        if (x.not) { mark(x.not.wrong, at); show(x.not.right, at); }
        (x.ex || []).concat(...(x.tables || []).map(k => k.rows.flat())).forEach(y => show(y, at));
      });
      t.daily.forEach(d => d.ex.forEach(y => show(y, 'daily'))); t.talk.lines.forEach(l => show(l[1], 'talk'));
      t.traps.forEach((x, i) => { if (!x.habit) mark(x.wrong, `mistake ${i + 1}`); show(x.right, `mistake ${i + 1}`); const m = /\(Step (\d+)\)/.exec(x.note); if (m && Number(m[1]) > t.steps.length) fail(`grammar ${t.id}: mistake ${i + 1} points to step ${m[1]}, which does not exist`); });
    }
    for (const [k, text, where] of right) if (k.includes(' ') && wrong.has(k)) fail(`grammar: "${text}" is right in ${where} but marked wrong in ${wrong.get(k)}`);
  }
  // The grammar pages (app.js) lean on these engine rules: the path holds every topic once, a practice run is in stage
  // order and never repeats a question, the gap check asks only real questions, and what is spoken has no sound hint.
  {
    const all = G.groups.flatMap(g => g.topics), path = EN.grPath(G);
    if (path.length !== all.length || new Set(path.map(t => t.id)).size !== all.length) fail('grammar path: it must hold every topic once');
    for (const t of all) {
      const P = {}, seen = new Set(); let guard = 0;
      for (;;) {
        const run = EN.grRun(t, EN.grAnswers(P, t));
        if (run.kind !== 'new' || ++guard > 9) break;
        const st = run.ids.map(i => t.practice[i].stage || 0);
        if (st.some((x, k) => k && x < st[k - 1])) fail(`grammar ${t.id}: a practice run is not in stage order`);
        for (const i of run.ids) { if (seen.has(i)) fail(`grammar ${t.id}: question ${i + 1} comes twice`); seen.add(i); EN.grAnswer(P, t, i, true, '2026-01-01'); }
      }
      if (seen.size !== t.practice.length) fail(`grammar ${t.id}: the practice runs reach ${seen.size} of ${t.practice.length} questions`);
      if (t.steps) {
        const S = {}; EN.grStepDone(S, t, 0, '2026-01-01'); EN.grAnswer(S, t, 0, true, '2026-01-01'); EN.grStepDone(S, t, 2, '2026-01-01');
        const g = EN.grSteps(S, t); if (g.count !== 2 || g.next !== 1 || S[EN.topicKey(t.id)].a[0] !== '1' || EN.grStatus(S, t, '2026-01-01').done) fail(`grammar ${t.id}: steps and answers must be kept side by side`);
      }
      if (EN.grStatus(P, t, '2026-01-01').st !== 'strong') fail(`grammar ${t.id}: every answer right must read as strong`);
      // Practised needs a real score: ten wrong answers leave the topic open, and a topic once practised stays practised.
      const Q = {}; for (let i = 0; i < Math.min(10, t.practice.length); i++) EN.grAnswer(Q, t, i, i < 5, '2026-01-01');
      const low = EN.grStatus(Q, t, '2026-01-01'); if (low.done || !low.low || low.st !== 'started' || Q[EN.topicKey(t.id)].s) fail(`grammar ${t.id}: five right in ten must not count as practised`);
      EN.grAnswer(Q, t, 5, true, '2026-01-01'); if (!EN.grStatus(Q, t, '2026-01-01').done) fail(`grammar ${t.id}: six right in ten must count as practised`);
      EN.grAnswer(Q, t, 0, false, '2026-01-01'); if (!EN.grStatus(Q, t, '2026-01-01').done) fail(`grammar ${t.id}: a practised topic must stay practised`);
      for (const x of (t.say || []).flatMap(y => y.ex).concat(t.form.map(r => r[2]))) if (/[()\[\]]|[A-Z]{2,}-/.test(EN.sayable(x)) || (!EN.sayable(x) && !/[A-Z]{2,}-|-[A-Z]{2,}/.test(x))) fail(`grammar ${t.id}: "${x}" cannot be spoken as it is written`);
    }
    for (const p of EN.grProbes(all.filter(t => t.v === 2))) if (!p.t.practice[p.first] || p.t.practice[p.first].t === 'say') fail(`grammar ${p.t.id}: its gap check question is missing`);
    if (EN.termParts('the subject and the verb', G.terms).filter(x => x.term).length < 1 && G.terms.verb) fail('glossary: a term in a line of text is not found');
  }
  console.log(`Handbook: ${topics} topics, ${gItems} practice items. Grammar course: ${v2} of ${tIds.size} topics rebuilt (${v2Items} items).`);
}

/* ---------- the vocabulary: the first filling of the database (db/vocab.json). The app holds no words ---------- */
{
  const REPO = path.join(ROOT, '../../..'), seed = JSON.parse(fs.readFileSync(path.join(REPO, 'db/vocab.json'), 'utf8')), setIds = new Set(), wordIds = new Map();
  ok(!fs.existsSync(path.join(ROOT, 'js/bank.js')), 'vocabulary: js/bank.js is back; the words belong in the database');
  ok(require('child_process').spawnSync(process.execPath, [path.join(REPO, 'tools/build-vocab-sql.js'), '--check']).status === 0, 'vocabulary: run node tools/build-vocab-sql.js');
  const shelves = EN.setVocab(Object.assign({ version: 'seed' }, seed)), B = { lists: EN.BANK_LISTS.map(id => ({ id, sets: seed.sets.filter(x => x.list === id).map(x => Object.assign({}, x, { words: seed.words.filter(w => w.set === x.id) })) })) };
  let nWords = 0;
  ok(seed.sets.every(x => EN.BANK_LISTS.includes(x.list)), 'word bank: a set is in a list that does not exist');
  for (const l of B.lists) {
    ok(l.sets.length, `word bank: list ${l.id} is empty`);
    for (const set of l.sets) {
      ok(set.list === l.id, `word bank: set ${set.id} is in the wrong list`);
      ok(!setIds.has(set.id), `word bank: set id ${set.id} is used twice`); setIds.add(set.id);
      const probs = EN.checkBankSet(set); probs.forEach(m => fail(`word bank ${set.id}: ${m}`));
      if (probs.length) continue;
      for (const w of set.words) {
        const id = w.id; nWords++; ok(id === EN.bankSlug(w.w), `word bank: the id of "${w.w}" must be ${EN.bankSlug(w.w)}`);
        ok(!wordIds.has(id), `word bank: "${w.w}" is in ${set.id} and in ${wordIds.get(id)}`); wordIds.set(id, set.id);
        EN.bankItems(set, w).forEach((it, i) => EN.validate(Object.assign({ id: 'x' }, it)).forEach(m => fail(`word bank ${set.id}: ${w.w}: practice ${i + 1}: ${m}`)));
      }
    }
  }
  ok(!/[\u0900-\u097f]/.test(JSON.stringify(seed)), 'word bank: contains Devanagari text');
  console.log(`Word bank: ${nWords} words in ${setIds.size} sets.`);
  // the two lists of the Words page: every entry is whole, once, in both the list and the reviews
  const listed = new Set();
  for (const l of shelves) for (const x of l.items) {
    const w = EN.word(x.id);
    ok(w && w.review && w.review.length, `vocab: ${x.id} has no questions`);
    ok(!listed.has(x.id), `vocab: ${x.id} is listed twice`); listed.add(x.id);
    ok(l.topics[x.topic] && x.w.topic && [1, 2, 3].includes(x.w.level) && x.w.rank && str(x.w.m) && x.w.ex.length >= 2, `vocab: ${x.id} has no topic, level, rank, meaning or examples`);
  }
  // A row typed by hand in the database, with only a word and a meaning, must work too, and a second load must not double anything.
  const before = Object.keys(EN.INDEX).length;
  const again = EN.setVocab({ version: 'x', sets: seed.sets, words: seed.words.concat([{ id: 'zz-bare', w: 'zz bare', m: 'a row with nothing else', ex: [], shelf: 'words', topic: 'Work' }, { id: 'zz-half', w: 'zz half', m: 'a row with one sentence', ex: ['This is zz half.'], set: seed.sets[0].id }]) });
  ok(again[0].items.length === shelves[0].items.length + 1 && EN.word('zz-bare').review.length === 2 && EN.word('zz-half').review.length === 3, 'vocab: a bare row does not work');
  EN.setVocab(Object.assign({ version: 'seed' }, seed));
  ok(Object.keys(EN.INDEX).length === before && !EN.word('zz-bare'), 'vocab: loading twice leaves something behind');
  console.log(`Words page: ${shelves.map(l => `${l.items.length} ${l.id}`).join(', ')}.`);
  EN.addMine('zz-own', { w: 'zz own', m: 'a test word', x: 'This is a zz own thing.' });
  ok(EN.word('zz-own').review.length === 3, 'own word: three questions'); EN.word('zz-own').review.forEach(it => EN.validate(it).forEach(m => fail(`own word: ${m}`)));
  delete EN.WORDS['zz-own']; [1, 2, 3].forEach(k => { delete EN.INDEX[`w.zz-own.r${k}`]; });
}

/* ---------- reference lists and read-aloud passages ---------- */
{
  const L = require('./js/lists.js'), C = require('./js/passages.js'), ids = new Set();
  let rows = 0, np = 0;
  for (const l of L) {
    ok(!ids.has('l.' + l.id), `lists: id ${l.id} is used twice`); ids.add('l.' + l.id);
    const probs = EN.checkList(l); probs.forEach(m => fail(`list ${l.id}: ${m}`));
    if (probs.length) continue;
    rows += EN.listRows(l).length;
    if (l.quiz) EN.listRows(l).forEach(r => EN.validate(Object.assign({ id: 'x' }, EN.listItem(l, r))).forEach(m => fail(`list ${l.id}: ${r[0]}: quiz: ${m}`)));
  }
  for (const c of C) {
    ok(str(c.id) && str(c.name) && str(c.about), 'passages: a collection needs id, name and about');
    for (const x of c.passages) { np++; ok(!ids.has('p.' + x.id), `passages: id ${x.id} is used twice`); ids.add('p.' + x.id); EN.checkPassage(x).forEach(m => fail(`passage ${x.id}: ${m}`)); }
  }
  ok(!/[ऀ-ॿ]/.test(fs.readFileSync(path.join(ROOT, 'js/lists.js'), 'utf8') + fs.readFileSync(path.join(ROOT, 'js/passages.js'), 'utf8')), 'lists or passages: contain Devanagari text');
  console.log(`Lists: ${L.length} with ${rows} rows. Passages: ${np}.`);
}

// plain words: short sentences, no grammar jargon
for (const [where, text] of plainWords) {
  if (JARGON.test(text)) fail(`${where}: uses a grammar term a learner may not know: "${text}"`);
  for (const sent of String(text).split(/(?<=[.!?])\s+/)) if (sent.split(/\s+/).length > 28) fail(`${where}: a sentence is longer than 28 words`);
}

/* ---------- the engine tests itself ---------- */
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `engine: ${m}: got ${JSON.stringify(a)}, expected ${JSON.stringify(b)}`);
eq(EN.norm("  She’s  NOT here, OK? "), 'she is not here ok', 'norm');
eq(EN.same("I'm Neha, and I'm a tester.", 'I am Neha and I am a tester'), true, 'short forms compare equal');
eq(EN.same("They aren't managers", 'They are not managers.'), true, "aren't = are not");
// "I'd" and "should've" are opened only where the next word settles the meaning.
eq(EN.same("I'd like to add a test", 'I would like to add a test'), true, "I'd + plain verb = I would");
eq(EN.same("We'd already sent the fix", 'We had already sent the fix'), true, "we'd + third form = we had");
eq(EN.same("You'd better check", 'You had better check'), true, "you'd better = you had better");
eq(EN.same("I'd like it", 'I had like it'), false, "I'd like is never I had like");
eq(EN.same("If I'd known", 'If I would known'), false, "I'd known is never I would known");
eq(EN.norm("I'd put it in a queue"), "i'd put it in a queue", "I'd before put, come, read: left as typed");
eq(EN.same("We should've tested it", 'We should have tested it'), true, "should've = should have");
eq(EN.same("I would've to check", 'I would have to check'), false, "would've is not opened before to");
eq(EN.checkLine({ answers: ['x y z'], need: [{ label: 'l', any: ["i'd"] }] }, "I think I'd ask Tarun first").ok, true, "a need phrase that ends in I'd finds I'd as typed");
eq(EN.checkLine({ answers: ['x y z'], need: [{ label: 'l', any: ["i'd"] }] }, 'I think I had ask Tarun first').ok, false, "and never I had");
eq(EN.same('There are 5 of us', 'there are five of us'), true, 'small numbers');
eq([EN.same('I dont know, it didnt run', "I don't know, it didn't run"), EN.same('It went up by 12%', 'it went up by 12 percent')], [true, true], 'no apostrophe, and per cent sign');
eq(EN.check({ t: 'fix', wrong: 'We are developer.', answers: ['We are developers.'] }, 'we are developer'), false, 'a fix item rejects the wrong sentence');
eq(EN.check({ t: 'fix', wrong: 'We are developer.', answers: ['We are developers.'] }, "We're developers"), true, 'a fix item accepts the short form');
eq(EN.check({ t: 'place', words: ['She', 'is', 'engineer'], gap: 2, word: 'an' }, { gap: 2, word: 'a' }), false, 'place needs the right word');
eq(EN.check({ t: 'place', words: ['She', 'is', 'engineer'], gap: 2, word: 'an' }, { gap: 1, word: 'an' }), false, 'place needs the right gap');
eq(EN.orderText({ end: '?' }, ['are', 'you', 'ready']), 'Are you ready?', 'order text');
eq(EN.validate({ t: 'order', tiles: ['a', 'b', 'c'], answers: ['A b d.'], why: 'x' }).length > 0, true, 'validate catches tiles that cannot build the answer');
{
  const parsed = EN.parseStory({ names: ['Vikram'], text: ['My name is *Vikram.', 'I am a *web developer, | and I work here.'] });
  eq([parsed.words.length, parsed.marks, parsed.words[3].name, parsed.words[8].pause, parsed.words[3].pause], [13, 2, true, 1, 2], 'parseStory');
  const r = EN.scoreReading(parsed, 'my name is bickram i am a vet developer and i work here');
  eq([r.scored, r.ok, r.missed.map(m => `${m.w}>${m.heard}`)], [12, 11, ['web>vet']], 'scoreReading: names are free, a wrong word is reported');
  const r2 = EN.scoreReading(parsed, 'my name is vikram i am web developer and i work here');
  eq([r2.ok, r2.missed.map(m => m.w)], [11, ['a']], 'scoreReading: a dropped word is reported');
  const times = r.heard.map((_, i) => ({ start: i * 0.4 + (i >= 4 ? 0.5 : 0) + (i >= 9 ? 0.3 : 0), end: i * 0.4 + 0.3 + (i >= 4 ? 0.5 : 0) + (i >= 9 ? 0.3 : 0) }));
  eq(EN.pausesAtMarks(parsed, r, times), { kept: 2, known: 2, total: 2 }, 'pausesAtMarks');
}
{
  const task = { min: 2, need: [{ label: 'q', start: ['are', 'is'], n: 1 }, { label: 's', re: '\\b(he|she)\\s+\\w+s\\b' }], avoid: [{ label: 'm', any: ['myself'] }] };
  eq(EN.checkWriting(task, 'Is she here? She works in Pune.').ok, true, 'checkWriting: a good text passes');
  eq(EN.checkWriting(task, 'is she here? she work in pune').checks.filter(c => !c.ok).length, 3, 'checkWriting: capitals, end mark and the pattern are caught');
  eq(EN.checkWriting(task, "Is she here? She works. i'm ok.").checks.find(c => /capital letter every/.test(c.text)).ok, false, 'checkWriting: a small "i" is caught');
  eq(EN.checkWriting(task, 'Myself Ravi. Is she here? She works.').ok, false, 'checkWriting: avoid');
  const t2 = { min: 1, need: [], avoid: [{ label: 'h', begins: ['how to'] }] };
  eq(EN.checkWriting(t2, 'How to fix it?').ok, false, 'checkWriting: begins catches a sentence start');
  eq(EN.checkWriting(t2, 'I know how to fix it.').ok, true, 'checkWriting: begins ignores the middle');
}
{
  const b = { t: 'build', start: 'I fixed it.', why: 'x', steps: [{ add: 'the bug', answers: ['I fixed the bug.'], bad: ['I fixed bug.'] }, { add: 'yesterday', answers: ['I fixed the bug yesterday.', 'Yesterday I fixed the bug.'], bad: ['I have fixed the bug yesterday.'] }] };
  eq(EN.validate(b), [], 'build: a good item is valid');
  eq([EN.check(b, ['I fixed the bug', 'yesterday, I fixed the bug']), EN.check(b, ['I fixed bug', 'I fixed the bug yesterday']), EN.checkStep(b, 0, 'I fixed it')], [true, false, false], 'build: steps are checked one by one, the sentence before is refused');
  eq(EN.validate(Object.assign({}, b, { steps: [b.steps[0], { add: 'yesterday', answers: ['I fixed the bug.'], bad: ['x'] }] })).length > 0, true, 'build: a step that does not grow is refused');
  const u = { t: 'upgrade', ask: 'To your lead, on chat', plain: 'Send me the file.', why: 'x', answers: ['Could you send me the file, please?', 'Could you please send me the file?'], need: [{ label: 'ask with could or can', any: ['could you', 'can you'] }, { label: 'name the file', any: ['file'] }], avoid: [{ label: 'no needful', any: ['do the needful'] }], bad: ['Kindly do the needful and send me the file.'] };
  eq(EN.validate(u), [], 'upgrade: a good item is valid');
  eq([EN.check(u, 'Can you share the file when you are free?'), EN.check(u, 'send me the file'), EN.check(u, 'could you'), EN.check(u, 'Could you do the needful and send the file?')], [true, false, false, false], 'upgrade: need, plain, length and avoid');
  eq(EN.validate(Object.assign({}, u, { bad: ['Can you send me the file?'] })).length > 0, true, 'upgrade: a weak line that passes is caught');
  const r = { t: 'role', title: 't', scene: 's', who: 'Priya', why: 'w', turns: [{ they: 'Is it ready?', ask: 'Say when', need: [{ label: 'when', any: ['today', 'tomorrow'] }], model: 'Not yet. It will be ready tomorrow.', bad: ['No.'] }, { they: 'OK.', ask: 'Thank her', answers: ['Thank you.', 'Thanks.'], model: 'Thank you.', bad: ['Ok bye.'] }] };
  eq([EN.validate(r), EN.check(r, ['It will be ready tomorrow morning.', 'thanks']), EN.check(r, ['No.', 'thanks'])], [[], true, false], 'role: turns are checked one by one');
  eq([EN.itemSecs(b), EN.itemSecs(r)], [52, 95], 'itemSecs');
}
eq(EN.pace(69, 27).wpm, 153, 'pace');
eq([EN.pace(69, 27).key, EN.pace(60, 30).key, EN.pace(40, 30).key], ['fast', 'clear', 'slow'], 'pace labels');
{
  const env = [].concat(Array(20).fill(0.001), Array(50).fill(0.2), Array(30).fill(0.001), Array(60).fill(0.25), Array(5).fill(0.001), Array(40).fill(0.2), Array(20).fill(0.001));
  const v = EN.voiced(env, 0.02);
  eq([v.silent, Math.round(v.start * 100), Math.round(v.end * 100), v.pauses.length, Math.round(v.pauses[0].len * 100)], [false, 40, 410, 1, 60], 'voiced: start, end and one pause');
  eq(EN.voiced(Array(100).fill(0.001), 0.02).silent, true, 'voiced: silence');
}
{
  const R = EN.review, P = {}, d1 = '2026-12-17';
  EN.finishDay(P, EN.day(1), d1);
  eq([P['d.001'].s, P['d.001'].n, P['w.advice'].n], [true, '2026-12-18', '2026-12-18'], 'finishDay: tomorrow is due, words are learnt');
  EN.bankAdd(P, 'd001.k03', d1);
  const w = EN.warmup(P, '2026-12-18', id => Boolean(EN.item(id)));
  eq([w.length, w[0].id, w[1].kind], [6, 'd001.k03', 'word'], 'warmup: the missed item first, then the five words');
  EN.bankResult(P, 'd001.k03', true, '2026-12-18'); EN.bankResult(P, 'd001.k03', true, '2026-12-21');
  eq([P['x.d001.k03'].r, P['x.d001.k03'].n], [false, '2026-12-28'], 'bank: two right answers, a third is still due');
  EN.bankResult(P, 'd001.k03', true, '2026-12-28');
  eq(P['x.d001.k03'].r, true, 'bank: three right answers clear the item');
  EN.finishDay(P, EN.day(2), '2026-12-18');
  eq([P['d.001'].r, P['d.001'].n, P['d.002'].n, EN.currentDay(P)], [true, null, '2026-12-19', 3], 'finishDay: only the newest day is due tomorrow');
  eq(EN.counts(P, '2026-12-19').words, 10, 'counts');
  eq(R.isDue(P['w.advice'], '2026-12-18'), true, 'a word is due the next day');
}
{
  const talk = PLAN.TALKS[1], prompt = EN.partnerPrompt(talk);
  ok(prompt.includes('=== EAGLEHUNT REPORT ===') && prompt.includes(`Talk: ${talk.id}`) && EN.TYPES.every(t => prompt.includes(t)), 'engine: the prompt must carry the report format');
  const r = EN.parseReport(`Here is your report!\n\n**=== EAGLEHUNT REPORT ===**\nTalk: w01\nMinutes: about 9\n**Easy to understand:** 4/5\nGrammar: 3/5\nWords: 3 out of 5\nFlow: 3/5\n\n## MISTAKES\n1. **Said:** “She give me many advices.”\n   **Better:** "She gives me a lot of advice."\n   Type: Verb form\n2. Said: I am working here since 2 years.\n   Better: I have worked here for 2 years.\n   Type: tense\n3. Said: Same.\n   Better: Same.\n   Type: other\n\nUNCLEAR WORDS\n- view (heard "few")\n- wise\n\nGOOD\n- You answered in full sentences.\n\nNEXT\n- Practise a and an before jobs.\n=== END ===`);
  eq([r.ok, r.talk, r.minutes, r.scores, r.mistakes.length, r.mistakes[0], r.unclear, r.good, r.next],
    [true, 'w01', 9, { clear: 4, grammar: 3, words: 3, flow: 3 }, 2, { said: 'She give me many advices.', better: 'She gives me a lot of advice.', type: 'verb form' }, [{ w: 'view', heard: 'few' }, { w: 'wise', heard: null }], 'You answered in full sentences.', 'Practise a and an before jobs.'], 'parseReport');
  eq(EN.parseReport('hello, how are you?').ok, false, 'parseReport refuses text that is not a report');
  eq(EN.parseReport('MISTAKES\nnone\nUNCLEAR WORDS\nnone').mistakes.length, 0, 'parseReport: none');
  ok(UNIT.test('x.' + EN.reportItem('w01', 0, r.mistakes[0]).id), 'engine: a report item id must be a valid unit');
}

/* ---------- every script parses; the page loads what the registry lists ---------- */
for (const f of fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js')).map(f => 'js/' + f)) {
  const r = spawnSync(process.execPath, ['--check', path.join(ROOT, f)]);
  if (r.status !== 0) fail(`${f} does not parse: ${String(r.stderr).split('\n').slice(0, 4).join(' ')}`);
  if (reg) ok(reg.files.includes(f), `registry does not list ${f}`);
}
if (reg) for (const k of ['english.p', 'english.notes', 'english.log', 'english.ans']) ok([...(reg.sync.state || []), ...(reg.sync.events || [])].some(a => a.key === k), `registry sync does not cover ${k}`);

/* ---------- the books: Sounds, Speaking, Writing ---------- */
{
  const f = 'js/books.js';
  if (fs.existsSync(path.join(ROOT, f))) {
    const B = require('./' + f), ids = new Set(); let nu = 0, ni = 0;
    if (reg) ok(reg.files.includes(f), `registry does not list ${f}`);
    { const an = fs.readFileSync(path.join(ROOT, 'js/anim.js'), 'utf8'); EN.MOUTH_IDS.forEach(k => ok(new RegExp('\\b' + k + ': \\{ lips').test(an), `books: mouth "${k}" has no drawing in anim.js`)); }
    for (const b of B) {
      ok(EN.BOOK_IDS.includes(b.id) && str(b.name) && str(b.tag) && str(b.about), `book ${b.id}: needs a known id, name, tag and about`);
      for (const part of b.parts) {
        ok(str(part.name) && str(part.note), `book ${b.id}: a part needs name and note`);
        for (const u of part.units) {
          nu++; ok(!ids.has(u.id), `book unit ${u.id}: id used twice`); ids.add(u.id);
          EN.checkUnit(u).forEach(m => fail(`book unit ${u.id}: ${m}`));
          for (const it of EN.unitItems(u)) {
            ni++; let fine = true;
            if (it.t === 'fill' || it.t === 'fix') fine = (it.answers || []).every(a => EN.check(it, a));
            if (it.t === 'order') fine = (it.answers || []).every(a => EN.check(it, EN.norm(a).split(' ')) || EN.check(it, a)) && !EN.shuffle(it.tiles, it.id).every((v, i) => v === i);
            ok(fine, `book unit ${u.id}: ${it.id} refuses its own answer or shows its tiles in order`);
          }
        }
      }
    }
    console.log(`Books: ${B.map(b => `${b.name} ${b.parts.reduce((a, p) => a + p.units.length, 0)}`).join(', ')}; ${nu} units, ${ni} practice items.`);
  }
}

/* ---------- the acted-out Speaking units (js/acts.js) ---------- */
{
  const parts = ['acts', 'acts-life', 'acts-calls', 'acts-work', 'acts-story', 'acts-interview'], X = {}, B = require('./js/books.js'), ids = new Set(B.find(b => b.id === 'speaking').parts.flatMap(p => p.units.map(u => u.id)));
  const page = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  for (const p of parts) { const f = `js/${p}.js`; if (reg) ok(reg.files.includes(f), `registry does not list ${f}`); ok(page.includes(`src="${f}"`), `index.html does not load ${f}`); for (const [k, v] of Object.entries(require('./' + f))) { ok(!X[k], `act ${k}: written twice`); X[k] = v; } }
  for (const id of ids) ok(X[id], `act ${id}: missing`);
  const L = require('./js/acts-list.js'), order = L.flatMap(g => g.units.map(u => u[0]));
  if (reg) ok(reg.files.includes('js/acts-list.js'), 'registry does not list js/acts-list.js');
  ok(page.includes('src="js/acts-list.js"'), 'index.html does not load js/acts-list.js');
  ok(order.length === ids.size && new Set(order).size === ids.size && order.every(id => ids.has(id)), 'acts-list: every Speaking unit once, and nothing else');
  ok(L.every(g => str(g.name) && str(g.note) && g.units.every(u => str(u[1]) && u[1].length <= 60 && !/[.?!]$/.test(u[1]))), 'acts-list: a name, a note or a line is missing, too long or ends with a full stop');
  ok(!/[\u2013\u2014\u0900-\u097F]/.test(JSON.stringify(L)), 'acts-list: a long dash or Devanagari text');
  ok(!/[\u2013\u2014\u0900-\u097F]/.test(JSON.stringify(X)), 'acts: a long dash or Devanagari text');
  for (const [id, a] of Object.entries(X)) {
    const at = `act ${id}`;
    ok(ids.has(id), `${at}: no such Speaking unit`);
    ok([a.scene, a.ask, a.time, a.use].every(str) && a.checks.length === 3 && a.checks.every(str), `${at}: needs scene, ask, time, use and three checks`);
    ok(a.try.length === 3 && a.try.filter(x => x.ok).length === 1 && a.try.every(x => str(x.s) && str(x.r) && str(x.w)), `${at}: try needs three openings, one of them ok`);
    ok(a.learn.length >= 3 && a.learn.every(x => str(x.j) && x.o.length === 2 && (x.a === 0 || x.a === 1) && str(x.w)), `${at}: a learn item is not complete`);
    ok(new Set(a.learn.map(x => x.a)).size === 2, `${at}: the better sentence is always in the same place`);
    for (const s of a.sets) {
      const gaps = new Set([...s.lines.join(' ').matchAll(/\{(\d)\}/g)].map(m => Number(m[1]))), talk = s.talk || a.talk || [];
      ok(str(s.name) && str(s.who) && s.lines.length === (a.jobs || a.learn).length, `${at}, ${s.name}: one label for each line`);
      ok(gaps.size === s.ex.length && s.ex.every((x, i) => str(x) && gaps.has(i) && !/[.?!]$/.test(x)), `${at}, ${s.name}: gaps and examples do not match`);
      const used = new Set(talk.flatMap(t => (typeof t.say === 'string' ? [] : [].concat(t.say))));
      ok(talk.length >= 4 && talk.every(t => str(t.they) && str(t.cue)) && s.lines.every((x, i) => used.has(i)) && [...used].every(i => s.lines[i]), `${at}, ${s.name}: the talk must use every line once`);
      talk.filter(t => typeof t.say === 'string').forEach(t => [...t.say.matchAll(/\{(\d)\}/g)].forEach(m => ok(gaps.has(Number(m[1])), `${at}: "${t.say}" uses a gap that is not there`)));
    }
  }
  console.log(`Acted-out Speaking units: ${Object.keys(X).length} of ${ids.size}.`);
}

/* ---------- "Go deeper" on a lesson page: every link in PLAN.RELATED leads somewhere real ---------- */
{
  const R = PLAN.RELATED || {}, G = require('./js/grammar.js'), L = require('./js/lists.js'), B = fs.existsSync(path.join(ROOT, 'js/books.js')) ? require('./js/books.js') : [];
  // Lessons are hidden (see SKILL.md), so the home card counts the Speaking units.
  if (reg) { const sp = B.find(b => b.id === 'speaking'), ids = sp.parts.flatMap(p => p.units.map(u => u.id)); ok(reg.progress.total === ids.length && ids.every(x => x.startsWith('sp-')), `registry progress.total is ${reg.progress.total}, not the ${ids.length} Speaking units`); }
  const topics = new Set(G.groups.flatMap(g => g.topics.map(t => t.id))), lists = new Set(L.map(l => l.id)), units = new Set(B.flatMap(b => b.parts.flatMap(p => p.units.map(u => u.id))));
  const pats = new Set(Object.values(EN.DAYS).map(d => d.pattern.id)), sounds = new Set(Object.values(EN.DAYS).map(d => d.sound && d.sound.id).filter(Boolean));
  const KIND = { t: topics, l: lists, u: units };
  let n = 0;
  for (const [what, map, known] of [['pattern', R.pattern || {}, pats], ['sound', R.sound || {}, sounds]]) {
    for (const [k, v] of Object.entries(map)) {
      ok(known.has(k), `PLAN.RELATED.${what}: "${k}" is not a ${what} of any lesson`);
      for (const ref of String(v).split(' ').filter(Boolean)) {
        n++; const m = /^([tlu]):(.+)$/.exec(ref);
        if (what === 'sound' && !m) { ok(units.has(ref), `PLAN.RELATED.sound ${k}: "${ref}" is not a book unit`); continue; }
        ok(Boolean(m) && KIND[m[1]].has(m[2]), `PLAN.RELATED.${what} ${k}: "${ref}" leads nowhere`);
      }
    }
  }
  for (const p of pats) ok(Boolean((R.pattern || {})[p]), `PLAN.RELATED.pattern has no links for the pattern "${p}"`);
  console.log(`Go deeper: ${n} links from ${Object.keys(R.pattern || {}).length} patterns and ${Object.keys(R.sound || {}).length} sounds.`);
}

/* ---------- Confidence, trained: the voice diary, the weekly missions, the mock interview (js/confidence.js) ---------- */
{
  const f = 'js/confidence.js', C = require('./' + f), raw = fs.readFileSync(path.join(ROOT, f), 'utf8');
  if (reg) ok(reg.files.includes(f) && reg.files.includes('css/confidence.css'), `registry does not list ${f} and css/confidence.css`);
  ok(!/[ऀ-ॿ]/.test(raw), `${f}: contains Devanagari text`);
  ok(!/[—–]/.test(raw), `${f}: contains an em or en dash: use a colon, a comma or a full stop`);
  // British spelling, where a word gives it away; and the Indian English habits the course itself corrects.
  const AMERICAN = /\b(colors?|colored|favorite\w*|behavior\w*|center(s|ed)?|(organ|real|recogn|priorit|optim|apolog|summar|minim|maxim|emphas|standard|custom|final|util|critic|categor|memor|author|normal|initial|synchron|character|special|visual|stabil)iz\w*|analyz\w*|labeled|labeling|traveled|traveling|traveler|canceled|canceling|modeled|modeling|fulfill|fulfills|enroll|enrolls|catalog|dialog|defense|offense|toward|vacation|math|gray|mom)\b/i;
  const HABITS = /\b(do the needful|revert back|prepone|discuss about|good name|passed out|having \w+ years|kindly|myself [A-Z]\w+\.|cope up|out of station)/i;
  const wc = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
  const SLOTS = new Set(['name', 'job', 'company', 'city']);
  Object.values(EN.DAYS).forEach(d => (d.speak.frames || []).forEach(line => line.forEach(x => { if (typeof x === 'object') SLOTS.add(x.slot || x.pick); })));
  const txt = (where, s, max, min) => {
    if (!str(s)) { fail(`${where}: missing`); return; }
    if (max && wc(s) > max) fail(`${where}: ${wc(s)} words, at most ${max}`);
    if (min && wc(s) < min) fail(`${where}: ${wc(s)} words, at least ${min}`);
    const am = AMERICAN.exec(s); if (am) fail(`${where}: American spelling or word "${am[0]}"`);
    const hb = HABITS.exec(s); if (hb) fail(`${where}: an Indian English habit the course corrects: "${hb[0]}"`);
    for (const sent of String(s).split(/(?<=[.!?])\s+/)) if (wc(sent) > 28) fail(`${where}: a sentence is longer than 28 words`);
  };
  const D = C.DIARY;
  txt('diary ask', D.ask, 12); txt('diary why', D.why, 50); txt('diary tip', D.tip, 45);
  ok(Number.isInteger(D.secs) && D.secs >= 45 && D.secs <= 90, 'diary: secs 45 to 90');
  ok(Array.isArray(D.cover) && D.cover.length >= 3 && D.cover.length <= 5, 'diary: cover 3 to 5 points'); (D.cover || []).forEach((x, i) => txt(`diary cover ${i + 1}`, x, 15));
  ok(JSON.stringify(D.points.map(x => [x.id, x.week])) === JSON.stringify([['v0', 0], ['v8', 8], ['v16', 16], ['v24', 24]]), 'diary: the points are v0, v8, v16, v24 at weeks 0, 8, 16, 24');
  D.points.forEach(x => { ok(UNIT.test('v.' + x.id) && str(x.name), `diary point ${x.id}: id and name`); txt(`diary point ${x.id} when`, x.when, 20); });
  txt('missions why', C.MISSION_WHY, 60);
  ok(C.MISSIONS.length === 24 && C.MISSIONS.every((m, i) => m.week === i + 1), 'missions: 24, one per week, in week order');
  for (const m of C.MISSIONS) {
    const at = `mission week ${m.week}`;
    txt(`${at} title`, m.title, 8); txt(`${at} task`, m.task, 60, 15); txt(`${at} why`, m.why, 40); txt(`${at} easier`, m.easier, 35); txt(`${at} ph`, m.ph, 10);
    if (!Array.isArray(m.lines) || m.lines.length < 2 || m.lines.length > 3) fail(`${at}: 2 or 3 lines`); else m.lines.forEach((l, i) => txt(`${at} line ${i + 1}`, l, 25));
  }
  const I = C.INTERVIEW, gids = I.groups.map(g => g.id), qids = new Set();
  txt('interview why', I.why, 50);
  I.groups.forEach(g => { ok(str(g.id) && str(g.name), 'interview: a group needs id and name'); txt(`interview group ${g.id} about`, g.about, 30); });
  ok(I.questions.length >= 40, `interview: ${I.questions.length} questions, at least 40`);
  for (const q of I.questions) {
    const at = `interview ${q.id}`;
    ok(/^[a-z0-9-]{3,30}$/.test(q.id || '') && UNIT.test('iv.' + q.id), `${at}: id must be 3 to 30 of a-z, 0-9 and -`);
    ok(!qids.has(q.id), `${at}: id used twice`); qids.add(q.id);
    ok(gids.includes(q.g), `${at}: unknown group ${q.g}`);
    txt(`${at} q`, q.q, 30); txt(`${at} aim`, q.aim, 40); txt(`${at} model`, q.model, 170, 70);
    ok([60, 90, 120].includes(q.secs), `${at}: secs 60, 90 or 120`);
    if (!Array.isArray(q.follow) || q.follow.length < 1 || q.follow.length > 2) fail(`${at}: 1 or 2 follow-ups`); else q.follow.forEach((x, i) => { txt(`${at} follow ${i + 1}`, x.q, 30); txt(`${at} follow ${i + 1} model`, x.model, 75, 20); });
    if (!Array.isArray(q.frame) || q.frame.length < 2 || q.frame.length > 4) fail(`${at}: 2 to 4 frames`); else q.frame.forEach((x, i) => { txt(`${at} frame ${i + 1}`, x, 25); ok(/_{3}/.test(x), `${at} frame ${i + 1}: needs a ___ gap`); });
    if (!Array.isArray(q.check) || q.check.length < 3 || q.check.length > 4) fail(`${at}: 3 or 4 checks`); else q.check.forEach((x, i) => txt(`${at} check ${i + 1}`, x, 16));
    if (!Array.isArray(q.pat) || q.pat.length < 1 || q.pat.length > 2) fail(`${at}: 1 or 2 patterns`); else q.pat.forEach(x => { const w = PLAN.WEEKS[(x || [])[0] - 1]; ok(Boolean(w && Number.isInteger(x[1]) && w.patterns[x[1]]), `${at}: pattern ${JSON.stringify(x)} is not in the plan`); });
    (q.lines || []).forEach(s => ok(SLOTS.has(s), `${at}: "${s}" is not a My lines slot of any lesson`));
  }
  gids.forEach(g => ok(I.questions.filter(q => q.g === g).length >= 6, `interview: group ${g} needs 6 or more questions`));
  console.log(`Confidence: ${D.points.length} diary points, ${C.MISSIONS.length} missions, ${I.questions.length} interview questions (${gids.map(g => `${g} ${I.questions.filter(q => q.g === g).length}`).join(', ')}).`);
}

// A constant that app.js uses but no longer defines stops the page at "Loading the course": it still parses, so look for the names.
{
  const src = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
  const names = new Set([...src.matchAll(/(?<![.\w$'"])[A-Z][A-Z0-9]*_[A-Z0-9_]+\b(?!['":])/g)].map(m => m[0]));
  for (const n of names) if (!new RegExp(`(?:const|let|var|function|,)\\s*${n}\\b\\s*[=(]`).test(src)) fail(`app.js uses ${n}, but nothing defines it`);
}

const mins = Object.values(EN.DAYS).map(d => Math.round(EN.dayTime(d, 12).total / 60));
console.log(`${days} day${days === 1 ? '' : 's'} written of ${EN.TOTAL_DAYS}, ${itemIds.size} exercise items, ${wordIds.size} words. Longest session: about ${Math.max(0, ...mins)} minutes.`);
console.log(bad ? `english: ${bad} problem${bad === 1 ? '' : 's'}.` : 'english: all good.');
process.exit(bad ? 1 : 0);
