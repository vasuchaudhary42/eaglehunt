#!/usr/bin/env node
// EagleHunt check: run this before every commit. It must end with "All green."
//   node tools/check.js                 every course, plus the shared checks
//   node tools/check.js dsa --seed 5    one course; other arguments go to that course's check
// Shared checks: every course in courses/registry.js has its folder and check.js; every file it
// lists exists; every script, stylesheet and lab page its pages load is listed (sw.js caches
// exactly that list for offline use); and no course file exists that the list forgets.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..', 'web');   // everything served to browsers and packed into the apps
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(ROOT, 'courses/registry.js'), 'utf8') + '\n;globalThis.__C = COURSES;', ctx);
const COURSES = ctx.__C;
const only = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : null;
const pass = process.argv.slice(only ? 3 : 2);
let bad = 0;
const fail = m => { bad++; console.log('FAIL ' + m); };

const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const c of COURSES) {
  if (only && c.id !== only) continue;
  const dir = path.join(ROOT, c.path);
  if (!fs.existsSync(dir)) { fail(`${c.id}: folder ${c.path} is missing`); continue; }
  for (const f of c.files) if (!fs.existsSync(path.join(dir, f))) fail(`${c.id}: registry lists ${f}, which does not exist`);
  for (const f of c.files.filter(f => f.endsWith('.html'))) {
    const html = fs.readFileSync(path.join(dir, f), 'utf8'), base = path.posix.dirname(f);
    for (const m of html.matchAll(/<script src="([^"]+)"/g)) {
      const abs = path.posix.normalize(path.posix.join(c.path, base, m[1]));
      if (!abs.startsWith(c.path)) continue;   // shared files (core/, registry) are cached by sw.js itself
      if (!c.files.includes(abs.slice(c.path.length))) fail(`${c.id}: ${f} loads ${m[1]} but the registry does not list it`);
    }
  }
  const served = walk(dir).map(f => path.relative(dir, f).split(path.sep).join('/')).filter(f => /\.(html|js|css)$/.test(f) && f !== 'check.js');
  for (const f of served) if (!c.files.includes(f)) fail(`${c.id}: ${f} exists but the registry does not list it, so it is not available offline`);
  const chk = path.join(dir, 'check.js');
  if (!fs.existsSync(chk)) { fail(`${c.id}: no check.js`); continue; }
  console.log(`\n== ${c.id} ==`);
  const r = spawnSync(process.execPath, [chk, ...pass], { stdio: 'inherit' });
  if (r.status !== 0) fail(`${c.id}: its check failed`);
}
if (!only) { const { stamped, SW } = require('./stamp.js'); try { if (stamped() !== fs.readFileSync(SW, 'utf8')) fail('web/sw.js: the file list is old. Run: node tools/stamp.js'); } catch (e) { fail('web/sw.js: ' + e.message); } }
console.log(`\n${COURSES.length} course${COURSES.length === 1 ? '' : 's'} in the registry. ${bad ? 'FAILED' : 'All green.'}`);
process.exit(bad ? 1 : 0);
