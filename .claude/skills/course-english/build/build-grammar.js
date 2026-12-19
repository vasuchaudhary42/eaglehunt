const fs = require('fs');
const fsx = require('fs');
const all = [].concat(require('./be-only.js').groups[0].topics.filter(t => t.id === 'be'), ...[1, 2, 3, 4, 5, 6, 7, 8].filter(n => fsx.existsSync(`${__dirname}/part-${n}.js`)).map(n => require(`./part-${n}.js`)));
const T = id => all.find(x => x.id === id);
// editor's fixes: "in a call" is said by good speakers too, so it is not taught as wrong
{ const t = T('place'); t.traps = t.traps.filter(x => !/in a call/.test(x.wrong));
  t.practice.forEach(p => { if (p.t === 'fill' && /a call with the client/.test(p.q)) { p.answers = ['on', 'in']; p.why = 'You are "on a call". "in a call" is also heard.'; }
    if (p.t === 'fix' && /entered into the office/.test(p.wrong)) { p.wrong = 'When I entered into the office, everyone was at their desk.'; p.answers = ['When I entered the office, everyone was at their desk.', 'When I entered the office, everyone was at their desks.']; p.why = 'No small word after "enter": entered the office.'; } }); }
// "take a call" (decide) is used in British business English too, so it is not taught as wrong
{ const t = T('make-do'); if (t) t.traps = t.traps.filter(x => !/take a call/.test(x.wrong)); }
// one animation for each topic (written apart, reviewed apart)
{ delete require.cache[require.resolve('./anims.js')]; const AN = require('./anims.js'); all.forEach(t => { if (AN[t.id]) t.anim = AN[t.id]; }); }
// THE BASELINE: the whole syllabus, fixed first (owner, 2026-12-19). [id, standard name]. A topic not written yet is listed as coming.
const BASE = [
  ['1. Foundations', [['parts', 'Parts of speech'], ['order', 'Sentence structure and word order'], ['be', 'The verb "to be"'], ['agree', 'Subject-verb agreement']]],
  ['2. Tenses', [['tenses', 'Tenses: the full chart'], ['present', 'Present simple tense'], ['doing', 'Present continuous tense'], ['past', 'Past simple tense'], ['past-doing', 'Past continuous tense'], ['have-done', 'Present perfect tense'], ['have-been-doing', 'Present perfect continuous tense'], ['had-done', 'Past perfect tense, and "I wish"'], ['future', 'Future: will, going to, present continuous'], ['future-more', 'Future continuous and future perfect tenses'], ['verbs3', 'Irregular verbs: the three forms']]],
  ['3. Sentence types', [['ask', 'Questions (interrogative sentences)'], ['not', 'Negative sentences'], ['tags', 'Question tags and short answers'], ['there-is', 'There is, there are']]],
  ['4. Nouns, articles, pronouns', [['nouns', 'Nouns: plural and possessive'], ['a-the', 'Articles: a, an, the'], ['much-many', 'Countable and uncountable nouns'], ['all-each', 'Determiners: all, every, each, both'], ['pronouns', 'Pronouns']]],
  ['5. Adjectives, adverbs, prepositions', [['describing', 'Adjectives and adverbs'], ['compare', 'Comparatives and superlatives'], ['in-on-at', 'Prepositions of time'], ['place', 'Prepositions of place and movement'], ['verb-with', 'Verbs and adjectives with prepositions']]],
  ['6. Modal verbs', [['can', 'Modals: can, could, may, might, would'], ['must', 'Modals: must, have to, should']]],
  ['7. Complex sentences', [['joining', 'Conjunctions and linkers'], ['if', 'Conditionals (if clauses)'], ['who-which', 'Relative clauses: who, which, that'], ['passive', 'Active and passive voice'], ['said-told', 'Reported (indirect) speech'], ['ing-to', 'Gerund or infinitive: -ing or to']]],
  ['8. Words in use', [['phrasal', 'Phrasal verbs'], ['make-do', 'Collocations: make, do, take, have'], ['writing', 'Punctuation and spelling']]],
];
const placed = new Set(BASE.flatMap(g => g[1].map(x => x[0])));
all.forEach(t => { if (!placed.has(t.id)) throw new Error('topic not in the baseline: ' + t.id); });
const G = { groups: BASE.map(([name, list]) => ({ name, topics: list.filter(([id]) => T(id)).map(([id, nm]) => Object.assign({ name: nm }, T(id), { name: nm })), coming: list.filter(([id]) => !T(id)).map(([id, nm]) => ({ id, name: nm })), order: list.map(([id]) => id) })) };
const q = v => JSON.stringify(v), key = k => /^[A-Za-z_$][\w$]*$/.test(k) ? k : q(k), str = s => (!s.includes("'") && !s.includes('\\') ? "'" + s + "'" : q(s));
const one = v => typeof v === 'string' ? str(v) : Array.isArray(v) ? '[' + v.map(one).join(', ') + ']' : v && typeof v === 'object' ? '{ ' + Object.entries(v).map(([k, x]) => key(k) + ': ' + one(x)).join(', ') + ' }' : String(v);
function pr(v, ind, max) { const flat = one(v); if (typeof v !== 'object' || v === null || flat.length + ind.length <= max) return flat; const inn = ind + '  ';
  return Array.isArray(v) ? '[\n' + v.map(x => inn + pr(x, inn, max)).join(',\n') + ',\n' + ind + ']' : '{\n' + Object.entries(v).map(([k, x]) => inn + key(k) + ': ' + pr(x, inn, max)).join(',\n') + ',\n' + ind + '}'; }
fs.writeFileSync(process.argv[2], `// The grammar handbook: the rules of everyday English, each with its own practice. Open at any time from the
// Grammar tab (#grammar/t/<id>); it is not part of the daily session. The contract is in
// .claude/skills/course-english/SKILL.md ("The grammar handbook"). Never change a topic id or reorder a
// practice list once it is live: the items are saved as gr.<topic>.01, gr.<topic>.02 ...
(function (root) {
  'use strict';
  const G = ${pr(G, '  ', 260)};
  if (typeof module !== 'undefined') module.exports = G; else root.EN = Object.assign(root.EN || {}, { GRAMMAR: G });
})(typeof self !== 'undefined' ? self : globalThis);
`);
