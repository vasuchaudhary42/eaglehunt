// node joinweek.js <weeks, e.g. 5 or 3,4,5> [--write]
// Joins w0N-a/b/c.js, sounds-w0N.js and check-w0N.js (the checkpoint: { title, piece, mission }) into the week
// file, then runs the real course check on a throwaway copy of the site with those weeks at ready 6.
// --write also writes js/weeks/w0N.js, the plan's ready and the registry into the repo.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const weeks = String(process.argv[2] || '').split(',').map(Number).filter(Boolean), WRITE = process.argv.includes('--write');
const REPO = path.resolve(__dirname, '../../../..'), HERE = process.env.PARTS || __dirname, pad = n => String(n).padStart(2, '0');
const fresh = f => { delete require.cache[require.resolve(f)]; return require(f); };
const q = v => JSON.stringify(v), key = k => /^[A-Za-z_$][\w$]*$/.test(k) ? k : q(k);
const str = s => (!s.includes("'") ? "'" + s.replace(/\\/g, '\\\\') + "'" : q(s));
const one = v => typeof v === 'string' ? str(v) : Array.isArray(v) ? '[' + v.map(one).join(', ') + ']' : v && typeof v === 'object' ? '{ ' + Object.entries(v).map(([k, x]) => key(k) + ': ' + one(x)).join(', ') + ' }' : String(v);
function pr(v, ind, max) {
  const flat = one(v);
  if (typeof v !== 'object' || v === null || flat.length + ind.length <= max) return flat;
  const inn = ind + '  ';
  if (Array.isArray(v)) return '[\n' + v.map(x => inn + pr(x, inn, max)).join(',\n') + ',\n' + ind + ']';
  return '{\n' + Object.entries(v).map(([k, x]) => inn + key(k) + ': ' + pr(x, inn, max)).join(',\n') + ',\n' + ind + '}';
}
const PLANS = fresh(path.join(REPO, 'web/courses/english/js/plan.js'));
function source(n) {
  const days = ['a', 'b', 'c'].flatMap(p => fresh(path.join(HERE, `w${pad(n)}-${p}.js`)));
  const W = { n, sounds: fresh(path.join(HERE, `sounds-w${pad(n)}.js`)), days, check: fresh(path.join(HERE, `check-w${pad(n)}.js`)) };
  const sit = (PLANS.WEEKS || PLANS.PLAN && PLANS.PLAN.WEEKS || []).find(w => w.n === n);
  return `// Week ${n}: ${sit ? sit.situation : ''}. Written by three authors to the Stage 1 outline, then reviewed and edited.
// The contract is in .claude/skills/course-english/SKILL.md. Never change an id once it is in use:
// progress, the mistake bank and sync all save them.
(function (root) {
  'use strict';
  const W = ${pr(W, '  ', 230)};
  if (typeof module !== 'undefined') module.exports = W; else root.EN.addWeek(${n}, W);
})(typeof self !== 'undefined' ? self : globalThis);
`;
}
function apply(root) {
  const E = path.join(root, 'web/courses/english');
  for (const n of weeks) fs.writeFileSync(path.join(E, `js/weeks/w${pad(n)}.js`), source(n));
  const planF = path.join(E, 'js/plan.js'); let p = fs.readFileSync(planF, 'utf8');
  for (const n of weeks) {
    const done = new RegExp(`(W\\(${n}, [^\\n]*'), \\d+\\)`);
    if (done.test(p)) p = p.replace(done, `$1, 6)`);
    else { const re = new RegExp(`(W\\(${n}, [^\\n]*')\\)`); if (!re.test(p)) throw new Error(`plan line of week ${n} not found`); p = p.replace(re, `$1, 6)`); }
  }
  fs.writeFileSync(planF, p);
  const regF = path.join(root, 'web/courses/registry.js'); let r = fs.readFileSync(regF, 'utf8');
  for (const n of weeks) if (!r.includes(`"js/weeks/w${pad(n)}.js"`)) {
    const last = [...r.matchAll(/"js\/weeks\/w(\d\d)\.js"/g)].map(m => m[0]).pop();
    r = r.replace(last, `${last}, "js/weeks/w${pad(n)}.js"`);
  }
  fs.writeFileSync(regF, r);
}
const T = fs.mkdtempSync(path.join(HERE, 'join.'));
try {
  fs.cpSync(path.join(REPO, 'web'), path.join(T, 'web'), { recursive: true });
  apply(T);
  try { process.stdout.write(execFileSync('node', [path.join(T, 'web/courses/english/check.js')], { encoding: 'utf8' })); }
  catch (e) { process.stdout.write(String(e.stdout || '') + String(e.stderr || '')); }
  if (WRITE) { apply(REPO); console.log(`written into the repo: week ${weeks.join(', ')}`); }
} finally { fs.rmSync(T, { recursive: true, force: true }); }
