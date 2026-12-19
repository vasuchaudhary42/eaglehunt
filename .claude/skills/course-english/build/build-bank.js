// Usage: node build.js /abs/path/to/web/courses/english/js/bank.js   -> assembles the word bank from the parts that exist.
const fs = require('fs');
// THE BASELINE: the eight lists in the order of use for a career, each with the reason it is there.
const LISTS = [
  ['phrases', 'Speaking phrases', 'Ready-made lines for meetings and interviews. They buy you time and make you sound fluent at once, so they come first.'],
  ['work', 'Work and tech words', 'The words of your own job, said the way a senior engineer says them.'],
  ['global', 'Indian English to global English', 'Forms that are normal in India but confuse listeners abroad, each with what to say instead.'],
  ['people', 'People and feelings', 'Exact words for how you feel and what a person is like: the heart of small talk and interviews.'],
  ['strong', 'Strong speaker words', 'Words that replace good, bad, big and very, and make you sound thoughtful. One per sentence.'],
  ['life', 'Everyday life', 'Home, food, health, money, travel: the words school never taught, for talk outside work.'],
  ['reading', 'Reading words: books and novels', 'Words you meet on every page of a novel. Learn them to read faster; most are for understanding, not for speech.'],
  ['slang', 'Gen-Z slang', 'To understand younger colleagues. Say only the ones marked fine at work.'],
];
const parts = [1, 2, 3, 4, 5, 6].filter(n => fs.existsSync(`${__dirname}/part-${n}.js`)).flatMap(n => require(`./part-${n}.js`));
const KEYS = ['w', 'pos', 'm', 'ex', 'f', 'also', 'say', 'wrong', 'alt', 'lv', 'use', 'note', 'pr'];
const clean = w => { const o = {}; KEYS.forEach(k => { if (w[k] !== undefined) o[k] = w[k]; }); return o; };
// a word that two writers both chose stays in the list that comes first in the baseline
const EN = require('/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/engine.js');
{ const seen = new Map(); for (const [id] of LISTS) for (const s of parts.filter(x => x.list === id)) s.words = s.words.filter(w => { const k = EN.bankSlug(w.w); if (seen.has(k)) { console.log(`dropped "${w.w}" from ${s.id}: already in ${seen.get(k)}`); return false; } seen.set(k, s.id); return true; }); }
const B = { lists: LISTS.map(([id, name, about]) => ({ id, name, about, sets: parts.filter(s => s.list === id).map(s => ({ id: s.id, list: id, name: s.name, words: s.words.map(clean) })) })) };
const q = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const one = v => (Array.isArray(v) ? '[' + v.map(one).join(', ') + ']' : v && typeof v === 'object' ? '{ ' + Object.entries(v).map(([k, x]) => `${k}: ${one(x)}`).join(', ') + ' }' : typeof v === 'string' ? q(v) : String(v));
let out = '';
for (const l of B.lists) {
  out += `      { id: ${q(l.id)}, name: ${q(l.name)}, about: ${q(l.about)}, sets: [\n`;
  for (const s of l.sets) out += `        { id: ${q(s.id)}, list: ${q(s.list)}, name: ${q(s.name)}, words: [\n${s.words.map(w => '          ' + one(w) + ',').join('\n')}\n        ] },\n`;
  out += '      ] },\n';
}
fs.writeFileSync(process.argv[2], `// The word bank: eight lists of sets of words and phrases, apart from the day lessons. Open from the Words tab
// (#words, #words/s/<set>, #words/plan). The contract is in .claude/skills/course-english/SKILL.md ("The word bank").
// A word's id is made from its text (EN.bankSlug) and is what progress saves as w.<id>: never change the text of a
// word once it is live; fix its meaning or examples freely.
(function (root) {
  const B = {
    lists: [
${out}    ],
  };
  if (typeof module !== 'undefined') module.exports = B; else root.EN = Object.assign(root.EN || {}, { BANK_DATA: B });
})(typeof self !== 'undefined' ? self : globalThis);
`);
console.log(B.lists.map(l => `${l.id}: ${l.sets.length} sets, ${l.sets.reduce((n, s) => n + s.words.length, 0)} words`).join('\n'));
