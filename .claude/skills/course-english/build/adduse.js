// node adduse.js <absolute path of a part file> [--write]
// A part file exports { <day number>: [use items] } (build, upgrade, role; see the "Use it" section of SKILL.md).
// Without --write: puts the items into a throwaway copy of the site and runs the real English check there, printing
// only what concerns the part's days and weeks. With --write: inserts them into js/weeks/wNN.js of this worktree,
// as a `use: [...]` line block right after the day's `title:` line (an existing block for that day is replaced).
// The insertion is additive on purpose, so that branches which edit other parts of a week merge cleanly.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const part = process.argv[2], write = process.argv.includes('--write');
if (!part) { console.log('usage: node adduse.js <absolute path of part file> [--write]'); process.exit(1); }
const REPO = path.resolve(__dirname, '../../../..');
delete require.cache[require.resolve(part)];
const data = require(part);
const days = Object.keys(data).map(Number).sort((a, b) => a - b);
if (!days.length || days.some(d => !(d >= 1 && d <= 144) || !Array.isArray(data[d]))) { console.log('the part file must export { <day 1..144>: [items] }'); process.exit(1); }

// A small serializer in the style of the week files: single quotes, two-space indent, short arrays on one line.
const q = s => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const key = k => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : q(k));
function lit(v, ind) {
  if (typeof v === 'string') return q(v);
  if (typeof v !== 'object' || v === null) return String(v);
  const pad = ' '.repeat(ind + 2), one = Array.isArray(v) ? `[${v.map(x => lit(x, 0)).join(', ')}]` : `{ ${Object.entries(v).map(([k, x]) => `${key(k)}: ${lit(x, 0)}`).join(', ')} }`;
  if (one.length + ind <= 150 && !/\n/.test(one)) return one;
  if (Array.isArray(v)) return `[\n${v.map(x => pad + lit(x, ind + 2)).join(',\n')},\n${' '.repeat(ind)}]`;
  return `{\n${Object.entries(v).map(([k, x]) => `${pad}${key(k)}: ${lit(x, ind + 2)}`).join(',\n')},\n${' '.repeat(ind)}}`;
}
function insert(src, n, items) {
  const lines = src.split('\n');
  const at = lines.findIndex(l => l === `        n: ${n},`);
  if (at < 0 || !/^        title: /.test(lines[at + 1])) throw new Error(`day ${n}: "n: ${n}," followed by its title line not found`);
  let end = at + 2;
  if (/^        use: \[/.test(lines[end])) { while (lines[end] !== '        ],' && end < lines.length) end++; end++; }
  const block = `        use: ${lit(items, 8)},`;
  lines.splice(at + 2, end - (at + 2), block);
  return lines.join('\n');
}
const weekOf = d => Math.ceil(d / 6), wf = (root, w) => path.join(root, `web/courses/english/js/weeks/w${String(w).padStart(2, '0')}.js`);
function apply(root) {
  for (const w of [...new Set(days.map(weekOf))]) {
    let src = fs.readFileSync(wf(root, w), 'utf8');
    for (const d of days.filter(x => weekOf(x) === w)) src = insert(src, d, data[d]);
    fs.writeFileSync(wf(root, w), src);
  }
}
if (write) { apply(REPO); console.log(`wrote the use items of days ${days.join(', ')}`); process.exit(0); }
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'adduse.'));
try {
  fs.cpSync(path.join(REPO, 'web'), path.join(T, 'web'), { recursive: true });
  apply(T);
  const weeks = new Set(days.map(weekOf));
  let out = '';
  try { out = execFileSync('node', [path.join(T, 'web/courses/english/check.js')], { encoding: 'utf8' }); } catch (e) { out = String(e.stdout || '') + String(e.stderr || ''); }
  const mine = out.split('\n').filter(l => l.startsWith('FAIL') && (days.some(d => new RegExp(`\\bday ${d}\\b`).test(l)) || [...weeks].some(w => new RegExp(`\\bweek ${w}\\b`).test(l)) || /engine|parse/.test(l)));
  mine.forEach(l => console.log(l));
  const W = require(wf(T, [...weeks][0]));
  console.log(mine.length ? `${mine.length} problem(s) in days ${days.join(', ')}.` : `days ${days.join(', ')}: clean.`);
  const EN = require(path.join(T, 'web/courses/english/js/engine.js'));
  for (const w of weeks) EN.addWeek(w, require(wf(T, w)));
  console.log('session minutes with a full warm-up: ' + days.map(d => `${d}: ${(EN.dayTime(EN.day(d), 12).total / 60).toFixed(1)}`).join(', '));
  void W;
} finally { fs.rmSync(T, { recursive: true, force: true }); }
