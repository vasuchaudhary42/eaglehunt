// node build-bank.js <path of js/bank.js> : writes the word bank from the three audited JSON files.
const fs = require('fs'), EN = require('/Users/vasu/Downloads/dsa-handbook-app/web/courses/english/js/engine.js');
const lists = ['bank-a', 'bank-b', 'bank-c'].flatMap(f => JSON.parse(fs.readFileSync(`${__dirname}/${f}.json`, 'utf8')));
lists.sort((a, b) => EN.BANK_LISTS.indexOf(a.id) - EN.BANK_LISTS.indexOf(b.id));
const q = v => JSON.stringify(v), key = k => /^[A-Za-z_$][\w$]*$/.test(k) ? k : q(k);
const str = s => (!s.includes("'") && !s.includes('\\') ? "'" + s + "'" : q(s));
const one = v => typeof v === 'string' ? str(v) : Array.isArray(v) ? '[' + v.map(one).join(', ') + ']' : v && typeof v === 'object' ? '{ ' + Object.entries(v).map(([k, x]) => key(k) + ': ' + one(x)).join(', ') + ' }' : String(v);
let n = 0;
const body = lists.map(l => `      { id: ${str(l.id)}, name: ${str(l.name)}, about: ${str(l.about)}, sets: [\n` + l.sets.map(s => { n += s.words.length; return `        { id: ${str(s.id)}, list: ${str(s.list)}, name: ${str(s.name)}, why: ${str(s.why)}, words: [\n` + s.words.map(w => '          ' + one(w) + ',').join('\n') + '\n        ] },'; }).join('\n') + '\n      ] },').join('\n');
fs.writeFileSync(process.argv[2], `// The word bank: eight lists of sets of words and phrases, apart from the day lessons. Open from the Words tab
// (#words, #words/s/<set>, #words/plan). The contract is in .claude/skills/course-english/SKILL.md ("The word bank").
// A word's id is made from its text (EN.bankSlug) and is what progress saves as w.<id>: never change the text of a
// word once it is live; fix its meaning or examples freely.
(function (root) {
  const B = {
    lists: [
${body}
    ],
  };
  if (typeof module !== 'undefined') module.exports = B; else root.EN = Object.assign(root.EN || {}, { BANK_DATA: B });
})(typeof self !== 'undefined' ? self : globalThis);
`);
console.log(`bank: ${lists.length} lists, ${lists.reduce((a, l) => a + l.sets.length, 0)} sets, ${n} words`);
