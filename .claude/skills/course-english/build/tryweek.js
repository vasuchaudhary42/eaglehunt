// node tryweek.js <week 3..8> <absolute path of your part file>
// Runs the real English course check on your days alone, in a throwaway copy of the site. Your days are
// checked as the FIRST days of the week (a part with days 15 and 16 is checked as days 13 and 14): read
// the day numbers in the check's messages that way. Words, ids and slots are checked across every part
// of the week only when the editor joins them, so keep to the ids the outline gives you.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const [week, part] = [Number(process.argv[2]), process.argv[3]];
if (!(week >= 3 && week <= 8) || !part) { console.log('usage: node tryweek.js <week 3..8> <absolute path of part file>'); process.exit(1); }
const REPO = '/Users/vasu/Downloads/dsa-handbook-app', HERE = __dirname;
const T = fs.mkdtempSync(path.join(HERE, 'try.'));
try {
  fs.cpSync(path.join(REPO, 'web'), path.join(T, 'web'), { recursive: true });
  delete require.cache[require.resolve(part)];
  const days = require(part);
  if (!Array.isArray(days) || !days.length) throw new Error('the part file must export an array of days');
  const first = (week - 1) * 6 + 1;
  const real = days.map(d => d.n);
  const sounds = require(path.join(HERE, `sounds-w${String(week).padStart(2, '0')}.js`));
  const src = `(function (root) {\n  "use strict";\n  const W = { n: ${week}, sounds: ${JSON.stringify(sounds)}, days: ${JSON.stringify(days.map((d, i) => Object.assign({}, d, { n: first + i })))} };\n  if (typeof module !== "undefined") module.exports = W; else root.EN.addWeek(${week}, W);\n})(typeof self !== "undefined" ? self : globalThis);\n`;
  const E = path.join(T, 'web/courses/english');
  fs.writeFileSync(path.join(E, `js/weeks/w${String(week).padStart(2, '0')}.js`), src);
  const planF = path.join(E, 'js/plan.js'); let p = fs.readFileSync(planF, 'utf8');
  const re = new RegExp(`(W\\(${week}, [^\\n]*')\\)`);
  if (!re.test(p)) throw new Error('plan line not found');
  // earlier unwritten weeks stay at ready 0; this week gets as many days as the part holds
  p = p.replace(re, `$1, ${days.length})`);
  fs.writeFileSync(planF, p);
  const regF = path.join(T, 'web/courses/registry.js'); let r = fs.readFileSync(regF, 'utf8');
  r = r.replace('"js/weeks/w02.js"', `"js/weeks/w02.js", "js/weeks/w${String(week).padStart(2, '0')}.js"`);
  fs.writeFileSync(regF, r);
  console.log(`(your days ${real.join(', ')} are checked here as days ${days.map((d, i) => first + i).join(', ')})`);
  try { process.stdout.write(execFileSync('node', [path.join(E, 'check.js')], { encoding: 'utf8' })); }
  catch (e) { process.stdout.write(String(e.stdout || '') + String(e.stderr || '')); }
} finally { fs.rmSync(T, { recursive: true, force: true }); }
