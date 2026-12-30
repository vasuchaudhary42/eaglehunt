#!/usr/bin/env node
// Writes the list of offline files, each with a fingerprint of its content, into web/sw.js.
//   node tools/stamp.js      run it after any change to a served file (the check fails when it was forgotten)
// Why: right after a publish the server can still hand out some old files for a short time. The browser
// compares each file with its fingerprint and takes the new version only when every file is the new one.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const ROOT = path.resolve(__dirname, '..', 'web'), SW = path.join(ROOT, 'sw.js');
// The shared files. The files of the courses come from courses/registry.js.
const CORE = ['index.html', 'login.html', 'admin.html', 'account.html', 'manifest.webmanifest', 'courses/registry.js', 'core/style.css', 'core/pages.css', 'core/course.css', 'core/shell.js', 'core/account.js', 'core/sync.js', 'core/push.js', 'core/review.js', 'core/fonts/fonts.css',
  'core/fonts/atkinson-hyperlegible-latin-400-normal.woff2', 'core/fonts/atkinson-hyperlegible-latin-700-normal.woff2',
  'core/fonts/jetbrains-mono-latin-400-normal.woff2', 'core/fonts/jetbrains-mono-latin-600-normal.woff2',
  'core/icons/apple-touch-icon.png', 'core/icons/favicon-32.png', 'core/icons/icon-192.png', 'core/icons/icon-512.png'];
const BLOCK = /\/\/ <files>[\s\S]*?\/\/ <\/files>/;
function stamped() {   // the text sw.js should have now
  const ctx = vm.createContext({}); vm.runInContext(fs.readFileSync(path.join(ROOT, 'courses/registry.js'), 'utf8') + '\n;globalThis.__C = COURSES;', ctx);
  const files = CORE.concat(...ctx.__C.map(c => c.files.map(f => c.path + f)));
  const lines = files.map(f => `  ${JSON.stringify(f)}: '${crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 16)}',`);
  return fs.readFileSync(SW, 'utf8').replace(BLOCK, () => `// <files> written by tools/stamp.js, do not edit\nconst FILES = {\n${lines.join('\n')}\n};\n// </files>`);
}
module.exports = { stamped, SW };
if (require.main === module) { const t = stamped(), same = t === fs.readFileSync(SW, 'utf8'); if (!same) fs.writeFileSync(SW, t); console.log(same ? 'web/sw.js is up to date.' : 'web/sw.js: file list written.'); }
