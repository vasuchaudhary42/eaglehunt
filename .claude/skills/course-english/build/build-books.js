// node build.js <path of js/books.js> : joins the part files that exist into the served file.
const fs = require('fs'), EN = require('/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/engine.js');
const META = [
  { id: 'sounds', name: 'Sounds', tag: 'Be understood the first time', files: ['sounds-1', 'sounds-2', 'sounds-3'],
    about: 'Your grammar can be perfect and a listener can still ask "Sorry?". This book fixes the sounds, the word stress and the sentence music that make an international listener understand you the first time. Your accent stays; the guessing goes.' },
  { id: 'speaking', name: 'Speaking', tag: 'What to say, and when', files: ['speaking-1', 'speaking-2', 'speaking-3', 'speaking-4'],
    about: 'Confidence is mostly knowing your first sentence. Each unit takes one moment, an interview question, a hard conversation at work, a call, and gives you the structure, the exact lines, and one go at saying it yourself.' },
  { id: 'writing', name: 'Writing', tag: 'Emails, chat, technical writing', files: ['writing-1', 'writing-2'],
    about: 'People who have never met you judge you by your messages. Each unit shows one message the way it is usually written, then the way a respected senior engineer writes it, and says exactly what changed.' },
];
const ORDER = { writing: ['Before you write', 'Emails that get answers', 'Chat and technical writing'] };
const out = [], seen = new Set(); let n = 0, bad = 0;
const ONLY = process.env.BOOKS ? process.env.BOOKS.split(',') : null;
for (const m of META.filter(x => !ONLY || ONLY.includes(x.id))) {
  let parts = [];
  for (const f of m.files) { const p = `${__dirname}/${f}.js`; if (fs.existsSync(p)) { delete require.cache[require.resolve(p)]; parts = parts.concat(require(p)); } }
  if (ORDER[m.id]) parts.sort((a, b) => ORDER[m.id].indexOf(a.name) - ORDER[m.id].indexOf(b.name));
  for (const part of parts) for (const u of part.units) { n++; if (seen.has(u.id)) { console.log('FAIL twice', u.id); bad++; } seen.add(u.id); for (const p of EN.checkUnit(u)) { console.log(`FAIL ${u.id}: ${p}`); bad++; } }
  if (parts.length) out.push({ id: m.id, name: m.name, tag: m.tag, about: m.about, parts });
}
const body = !out.length ? '[]' : '[\n' + out.map(b => `    { id: ${JSON.stringify(b.id)}, name: ${JSON.stringify(b.name)}, tag: ${JSON.stringify(b.tag)}, about: ${JSON.stringify(b.about)}, parts: [\n` + b.parts.map(p => `      { name: ${JSON.stringify(p.name)}, note: ${JSON.stringify(p.note)}, units: [\n` + p.units.map(u => `        { id: ${JSON.stringify(u.id)}, title: ${JSON.stringify(u.title)}, why: ${JSON.stringify(u.why)}, goal: ${JSON.stringify(u.goal)},\n          blocks: [\n${u.blocks.map(x => '            ' + JSON.stringify(x)).join(',\n')},\n          ],\n          practice: [\n${u.practice.map(x => '            ' + JSON.stringify(x)).join(',\n')},\n          ],\n          task: ${JSON.stringify(u.task)} }`).join(',\n') + ',\n      ] }').join(',\n') + ',\n    ] }').join(',\n') + ',\n  ]';
fs.writeFileSync(process.argv[2], `// The books: Sounds, Speaking, Writing (Library, #book/<id>, #unit/<id>), one unit a day. The contract is in
// .claude/skills/course-english/SKILL.md ("The books"). A unit's progress is saved as b.<unit id> and its practice
// items as bk.<unit id>.NN by position: never change a unit id, and add practice items at the end only.
(function (root) {
  const B = ${body};
  if (typeof module !== 'undefined') module.exports = B; else root.EN = Object.assign(root.EN || {}, { BOOKS: B });
})(typeof self !== 'undefined' ? self : globalThis);
`);
console.log(`books: ${out.map(b => b.id + ' ' + b.parts.reduce((a, p) => a + p.units.length, 0)).join(', ')}; ${n} units; ${bad} problems`);
