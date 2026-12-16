#!/usr/bin/env node
// Check for the Python course. Dev only: not shipped (web/.assetsignore).
//
//   node courses/python/check.js                    run everything
//   node courses/python/check.js --file notes/x.md  check one note only
//   node courses/python/check.js --strict           also fail on Python code blocks that do not parse
//   (--seed and --runs are accepted, as tools/check.js passes them to every course, and ignored)
//
// Renders every note with js/md.js, the same renderer the page uses, and checks: every chapter in
// js/data.js has its note and every note is a chapter; the registry lists every note and the right
// total; unit ids are valid and unique; nothing is left unrendered; every link to another note or to
// a heading points at something that exists; no Devanagari text. Python blocks are parsed with
// python3 when it is installed; a block that does not parse is reported (it may be a fragment).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), { spawnSync } = require('child_process');
const ROOT = __dirname;
const arg = name => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : null; };
const only = arg('file'), strict = process.argv.includes('--strict');
let bad = 0;
const fail = m => { bad++; console.log('FAIL ' + m); };

const { TRACKS, CHAPTERS } = require('./js/data.js');
const MD = require('./js/md.js');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(ROOT, '..', 'registry.js'), 'utf8') + '\n;globalThis.__C = COURSES;', ctx);
const reg = ctx.__C.find(c => c.id === 'python');

if (!reg) fail('registry has no python entry');
else {
  if (reg.progress.total !== CHAPTERS.length) fail(`registry progress.total is ${reg.progress.total}, but there are ${CHAPTERS.length} chapters`);
  for (const c of CHAPTERS) if (!reg.files.includes('notes/' + c.file)) fail(`registry does not list notes/${c.file}`);
}
const ids = new Set();
for (const c of CHAPTERS) {
  if (!/^[a-z0-9][a-z0-9._-]{0,119}$/.test(c.id)) fail(`chapter id "${c.id}" is not a valid unit id`);
  if (ids.has(c.id)) fail(`chapter id "${c.id}" is used twice`);
  ids.add(c.id);
  for (const k of ['file', 'n', 'd', 'hrs']) if (!c[k]) fail(`${c.id}: no ${k}`);
}
const onDisk = fs.readdirSync(path.join(ROOT, 'notes')).filter(f => f.endsWith('.md'));
const BYFILE = Object.fromEntries(CHAPTERS.map(c => [c.file, c]));
for (const f of onDisk) if (!BYFILE[f]) fail(`notes/${f} is not a chapter in js/data.js`);

const rendered = {};
for (const c of CHAPTERS) {
  const p = path.join(ROOT, 'notes', c.file);
  if (!fs.existsSync(p)) { fail(`${c.id}: notes/${c.file} is missing`); continue; }
  const links = [];
  const r = MD.render(fs.readFileSync(p, 'utf8'), { link: h => { links.push(h); return h; } });
  rendered[c.file] = { r, links, ids: new Set(r.html.match(/ id="([^"]+)"/g).map(m => m.slice(5, -1))) };
}
let pyBlocks = 0, pyBad = 0;
const py = spawnSync('python3', ['--version']).status === 0;
for (const c of CHAPTERS) {
  if (only && !only.endsWith(c.file)) continue;
  const x = rendered[c.file]; if (!x) continue;
  const text = fs.readFileSync(path.join(ROOT, 'notes', c.file), 'utf8');
  if (/[ऀ-ॿ]/.test(text)) fail(`${c.file}: contains Devanagari text (the course is English only)`);
  x.r.problems.forEach(m => fail(`${c.file}: ${m}`));
  const outside = x.r.html.replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<code>[\s\S]*?<\/code>/g, '');
  if (/```|~~~/.test(outside)) fail(`${c.file}: a code fence was left unrendered`);
  if (/^\s*\|.*\|\s*$/m.test(outside)) fail(`${c.file}: a table row was left unrendered`);
  if (/^#{1,6} /m.test(outside)) fail(`${c.file}: a heading was left unrendered`);
  if (!x.r.toc.length) fail(`${c.file}: no headings, so no table of contents`);
  for (const h of x.links) {
    if (/^[a-z]+:/i.test(h)) continue;
    const [file, anchor] = h.replace(/^\.\//, '').split('#');
    const target = file ? rendered[file] : x;
    if (file && !BYFILE[file]) { console.log(`note ${c.file}: link to ${file}, which is not in the course (opens the overview)`); continue; }
    if (!target) { fail(`${c.file}: link to ${file}, which did not render`); continue; }
    if (anchor && !target.ids.has(anchor)) fail(`${c.file}: link ${h} points at no heading`);
  }
  if (py) {
    const blocks = x.r.codes.filter(b => /^(python|py)$/i.test(b.lang));
    pyBlocks += blocks.length;
    const res = spawnSync('python3', ['-I', '-c', 'import ast,json,sys\nout=[]\nfor i,s in enumerate(json.load(sys.stdin)):\n  try: ast.parse(s)\n  except SyntaxError as e: out.append([i,e.lineno,str(e.msg)])\nprint(json.dumps(out))'], { input: JSON.stringify(blocks.map(b => b.code)) });
    const errs = res.status === 0 ? JSON.parse(String(res.stdout)) : [];
    pyBad += errs.length;
    for (const [i, line, msg] of errs) (strict ? fail : m => console.log('note ' + m))(`${c.file}: python block ${i + 1}, line ${line}: ${msg}`);
  }
}
console.log(`${CHAPTERS.length} chapters in ${TRACKS.length} tracks.${py ? ` ${pyBlocks - pyBad} of ${pyBlocks} Python blocks parse.` : ' python3 not found: Python blocks not parsed.'}`);
console.log(bad ? `python: ${bad} problem${bad === 1 ? '' : 's'}.` : 'python: all good.');
process.exit(bad ? 1 : 0);
