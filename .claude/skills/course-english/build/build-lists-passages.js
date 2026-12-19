// Usage: node build.js /abs/web/courses/english/js   -> writes lists.js and passages.js from the parts that exist.
const fs = require('fs'), dir = process.argv[2];
const q = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
const one = v => (Array.isArray(v) ? '[' + v.map(one).join(', ') + ']' : v && typeof v === 'object' ? '{ ' + Object.entries(v).map(([k, x]) => `${k}: ${one(x)}`).join(', ') + ' }' : typeof v === 'string' ? q(v) : String(v));
const lists = [1, 2, 3].filter(n => fs.existsSync(`${__dirname}/part-${n}.js`)).flatMap(n => require(`./part-${n}.js`));
let out = lists.map(l => `    { id: ${q(l.id)}, name: ${q(l.name)},\n      about: ${q(l.about)},\n      how: ${q(l.how)},\n      cols: ${one(l.cols)},${l.quiz ? `\n      quiz: ${one(l.quiz)},` : ''}\n      groups: [\n${l.groups.map(g => `        { name: ${q(g.name)},${g.note ? ` note: ${q(g.note)},` : ''} rows: [\n${g.rows.map(r => '          ' + one(r) + ',').join('\n')}\n        ] },`).join('\n')}\n      ] },`).join('\n');
fs.writeFileSync(`${dir}/lists.js`, `// Reference lists: tables to look things up and to learn by heart, ten rows a day (Grammar tab, #grammar/l/<id>).
// The contract is in .claude/skills/course-english/SKILL.md ("Reference lists"). A quiz item is saved as
// ls.<list>.<row number>: add rows at the end of a group's list only if you accept that later rows shift.
(function (root) {
  const L = [
${out}
  ];
  if (typeof module !== 'undefined') module.exports = L; else root.EN = Object.assign(root.EN || {}, { LISTS: L });
})(typeof self !== 'undefined' ? self : globalThis);
`);
const pdir = __dirname + '/../pass';
const cols = [1, 2].filter(n => fs.existsSync(`${pdir}/part-${n}.js`)).flatMap(n => require(`${pdir}/part-${n}.js`));
// the order of the collections is the order of a week: a sound, work talk, an interview answer, confidence, an idea, life
const ORDER = ['sounds', 'work-talk', 'interviews', 'confidence', 'ideas', 'life'];
cols.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
out = cols.map(c => `    { id: ${q(c.id)}, name: ${q(c.name)}, about: ${q(c.about)}, passages: [\n${c.passages.map(x => `      { id: ${q(x.id)}, title: ${q(x.title)},\n        focus: ${q(x.focus)},\n        tip: ${q(x.tip)},\n        text: [\n${x.text.map(t => '          ' + q(t) + ',').join('\n')}\n        ],\n        hard: ${one(x.hard)} },`).join('\n')}\n    ] },`).join('\n');
fs.writeFileSync(`${dir}/passages.js`, `// Read-aloud passages: long paragraphs for the Read tab (#read/p/<id>), one a day. The contract is in
// .claude/skills/course-english/SKILL.md ("Read-aloud passages"). A reading is logged under p.<id>: never change an id.
(function (root) {
  const C = [
${out}
  ];
  if (typeof module !== 'undefined') module.exports = C; else root.EN = Object.assign(root.EN || {}, { PASSAGES: C });
})(typeof self !== 'undefined' ? self : globalThis);
`);
console.log(`lists: ${lists.length}, rows ${lists.reduce((n, l) => n + l.groups.reduce((m, g) => m + g.rows.length, 0), 0)}; passages: ${cols.reduce((n, c) => n + c.passages.length, 0)} in ${cols.length} collections`);
