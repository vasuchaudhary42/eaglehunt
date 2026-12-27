// English course engine: everything that needs no page. index.html (through app.js) and check.js use the same code.
//   text      norm, same, parseStory
//   items     check, answerText, validate, SECONDS, itemSecs, shuffle; the long types build, upgrade, role (checkLine, checkStep)
//   content   addWeek, day, item, word (week files call addWeek through js/weeks/wNN.js), addItems, checkItems
//   writing   checkWriting
//   reading   scoreReading, pace, voiced, pausesAtMarks
//   progress  dayKey, finishDay, bankAdd, bankResult, warmup, counts, streak   (the saved object english.p)
//   partner   partnerPrompt, parseReport
// Load ../../core/review.js before this file.
(function (root, factory) {
  const R = typeof module !== 'undefined' ? require('../../../core/review.js') : root.EH.review;
  const EN = factory(R);
  if (typeof module !== 'undefined') module.exports = EN; else root.EN = Object.assign(root.EN || {}, EN);
})(typeof self !== 'undefined' ? self : globalThis, function (R) {
  'use strict';
  const TOTAL_DAYS = 144;

  /* ---------------- text ---------------- */
  // Short forms a learner may type or a machine may hear. "'s" is kept only where it can only mean "is".
  const SHORT = {
    "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are',
    "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is', "there's": 'there is', "here's": 'here is',
    "what's": 'what is', "who's": 'who is', "where's": 'where is', "how's": 'how is',
    "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
    "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
    "can't": 'cannot', "couldn't": 'could not', "won't": 'will not', "wouldn't": 'would not', "shouldn't": 'should not', "mustn't": 'must not', "needn't": 'need not',
    "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not',
    "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "they'll": 'they will', "he'll": 'he will', "she'll": 'she will', "it'll": 'it will',
    "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have', "let's": 'let us',
    // the same, typed on a phone without the apostrophe (only where the bare word cannot be another word)
    dont: 'do not', doesnt: 'does not', didnt: 'did not', isnt: 'is not', arent: 'are not', wasnt: 'was not', werent: 'were not',
    cant: 'cannot', couldnt: 'could not', wouldnt: 'would not', shouldnt: 'should not', havent: 'have not', hasnt: 'has not', hadnt: 'had not',
    youre: 'you are', theyre: 'they are', ive: 'i have', youve: 'you have', weve: 'we have', theyve: 'they have', thats: 'that is', whats: 'what is',
  };
  const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  // One spelling for comparing: lower case, no punctuation, short forms opened, small numbers as words.
  // "I'd" is "I had" or "I would". It is opened only where the next word settles it: "had" before "better" and before a
  // third form (I'd seen, I'd already finished), "would" before a plain verb (I'd like, I'd say). Before a verb whose
  // plain and third forms are the same (I'd put, I'd come, I'd read) it is left as it was typed, since both are possible.
  const D_WHO = /^(i|you|he|she|it|we|they|who|that|there)'d$/;
  const D_SKIP = new Set('already never just also probably really still always definitely only even not ever often certainly recently'.split(' '));
  const D_HAD = new Set(('better been had got gotten done gone seen known taken given written spoken broken chosen forgotten driven eaten fallen flown grown thrown shown drawn worn torn sworn begun drunk sung rung sunk swum risen ridden hidden bitten frozen stolen woken ' +
    'made said told sold paid sent spent lent built felt kept left meant met slept lost won held brought bought thought caught taught fought sought found heard stood understood sat led fed fled withdrawn undone redone rewritten overwritten overridden rebuilt mistaken misunderstood forgiven proven ' +
    'laid lit shot stuck struck hung dug spun swept bent dealt dreamt learnt burnt spelt spilt bound shaken').split(' '));
  const D_BOTH = new Set('put set let cut hit quit shut cost hurt read run rerun come become overcome spread split bet cast reset upset beat broadcast forecast input output fit shed rid wed'.split(' '));
  const D_PLAIN_ED = /^(need|feed|proceed|exceed|succeed|speed|embed|bleed|breed|seed|weed|heed|shred)$/;
  // "should've" is "should have" before a third form (should've tested), never before "to" or a thing ("would've to").
  const VE = /^(should|could|would|might|must)'ve$/, VE_NOT = new Set('to a an the any some no my your our their his her its this that these those'.split(' '));
  function openD(w) {
    return w.map((x, i) => {
      if (VE.test(x)) return w[i + 1] && !VE_NOT.has(w[i + 1]) ? `${x.slice(0, -3)} have` : x;
      if (!D_WHO.test(x)) return x;
      let k = i + 1; while (k < w.length && D_SKIP.has(w[k])) k++;
      const nx = w[k];
      if (!nx || D_BOTH.has(nx) || !/^[a-z]+$/.test(nx)) return x;
      return `${x.slice(0, -2)} ${D_HAD.has(nx) || (/ed$/.test(nx) && !D_PLAIN_ED.test(nx)) ? 'had' : 'would'}`;
    });
  }
  function norm(s, keepD) {
    const w = String(s == null ? '' : s).toLowerCase().replace(/[‘’ʼ`]/g, "'")
      .replace(/\b(he|she|it|that|there|who|what|where|how|everyone|nobody)'s (been|got|had)\b/g, '$1 has $2')   // "'s" is "has" before been, got, had
      .replace(/(\d)\s*%/g, '$1 percent').replace(/\bper cent\b/g, 'percent')                                // 12% = 12 percent = 12 per cent
      .replace(/\be-mail/g, 'email')                                                                          // e-mail = email
      .replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/)
      .map(w => w.replace(/^'+|'+$/g, '')).filter(Boolean);
    return (keepD ? w : openD(w))
      .map(w => SHORT[w] || (/^\d+$/.test(w) && NUM[Number(w)]) || w).join(' ')
      .replace(/\bcan not\b/g, 'cannot').replace(/\bokay\b/g, 'ok');
  }
  const same = (a, b) => norm(a) === norm(b);
  // Does a text hold a phrase of a need or avoid list (inside it, or at its start)? A phrase that ends in "I'd" cannot
  // be opened, so it is looked for in the text as typed: there it finds "I'd like" and "I'd seen", and nothing else.
  const holds = (x, p, start) => { const n = norm(p), h = norm(x, /'d$/.test(n)); return start ? (h + ' ').startsWith(n + ' ') : (' ' + h + ' ').includes(' ' + n + ' '); };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // A story paragraph is a list of sentences with marks: "*word" is said stronger, "|" is a short pause.
  // The end of a sentence is a long pause. Returns the words in order with those marks.
  function parseStory(story) {
    const words = [], sentences = [];
    story.text.forEach((line, si) => {
      const from = words.length;
      for (const raw of line.split(/\s+/).filter(Boolean)) {
        if (raw === '|') { if (words.length) words[words.length - 1].pause = Math.max(words[words.length - 1].pause, 1); continue; }
        const strong = raw.startsWith('*') || /^["(]\*/.test(raw);
        const w = raw.replace('*', '');
        words.push({ w, strong, pause: 0, s: si, name: (story.names || []).some(n => norm(n) === norm(w)) });
      }
      if (words.length > from) words[words.length - 1].pause = 2;
      sentences.push({ from, to: words.length, plain: words.slice(from).map(x => x.w).join(' ') });
    });
    if (words.length) words[words.length - 1].pause = 0;      // nothing to pause for after the last word
    return { words, sentences, plain: sentences.map(s => s.plain).join(' '), marks: words.filter(w => w.pause).length };
  }

  /* ---------------- exercise items ---------------- */
  // Rough seconds one item takes; check.js adds them up so no session runs past 30 minutes.
  const SECONDS = { choose: 14, hear: 9, stress: 10, fill: 20, dictate: 30, fix: 32, order: 24, place: 18, match: 30, say: 14, recall: 22, build: 20, upgrade: 50, role: 35 };
  // build is 20 a step, role 35 a turn (hear the line, think, type or say, read the model), each with a little to start.
  const itemSecs = it => it.t === 'build' ? 12 + SECONDS.build * (it.steps || []).length : it.t === 'role' ? 25 + SECONDS.role * (it.turns || []).length : SECONDS[it.t] || 20;
  const placeText = it => { const w = it.words.slice(); w.splice(it.gap, 0, it.word); return w.join(' '); };
  const accepted = it => it.t === 'dictate' ? [it.say].concat(it.answers || []) : it.t === 'place' ? [placeText(it)] : (it.answers || []);
  // order items: the tiles are lower case (except "I" and names); the built sentence gets its capital and end mark here.
  const orderText = (it, tiles) => cap(tiles.join(' ')) + (it.end || '.');

  /* Two clauses that may stand in either order. "If it rains, I will stay at home." is also right as "I will stay at home
     if it rains", and the other way round, so a tile answer in the other order is accepted (and so is the same order with
     the tiles of a fix or upgrade item). Only the plain cases: one joining word (if, when, because...), no second clause,
     and never after a verb of knowing or asking, where "if" and "when" start a reported question and cannot move.
     Returns the other orders, already through norm(). */
  const SUBS = ['even though', 'even if', 'as soon as', 'if', 'unless', 'because', 'although', 'though', 'when', 'whenever', 'while', 'before', 'after', 'until', 'once', 'since'];
  const SUBJECT = ['i', 'you', 'we', 'he', 'she', 'it', 'they', 'there', 'this', 'that', 'everyone', 'someone', 'nobody'];
  const NO_SWAP_WORD = /^(and|but|or|so|that|which|who|whom|whose|whether|what|why|how|where|than|then)$/;
  const NO_SWAP_BEFORE = /^(know|knows|knew|known|ask|asks|asked|asking|wonder|wonders|wondered|wondering|sure|certain|check|checks|checked|see|sees|decide|decides|decided|remember|remembers|remembered|say|says|said|out|understand|understands|understood|confirm|confirms|confirmed|matter|matters|idea|clear|day|days|week|weeks|month|months|year|years|night|morning|evening|minute|minutes|hour|hours|time|times|moment|one|just|only|even|right|long|soon|shortly|ever|as|not|except|especially|like|on|to|of|about|at|up|the|a|an|is|was|are|were|am|be|been|look|looks|looked|looking|named|go|goes|went|run|runs|ran|take|takes|took|come|comes|came|[a-z]+ly)$/;
  const subAt = (w, p) => SUBS.find(c => { const cw = c.split(' '); return cw.every((x, k) => w[p + k] === x); }) || null;
  function clauseSwaps(answer) {
    const raw = String(answer || '').trim(), body = raw.replace(/[.?!]+$/, ''), parts = body.split(','), out = [];
    if (parts.length === 2) {                                   // the if-part first, with its comma
      const sub = norm(parts[0]).split(' ').filter(Boolean), main = norm(parts[1]).split(' ').filter(Boolean);
      if (subAt(sub, 0) && sub.length >= 2 && main.length >= 2 && !NO_SWAP_WORD.test(main[0])
        && !(['he', 'she', 'they'].includes(main[0]) && !SUBJECT.includes(sub[subAt(sub, 0).split(' ').length]))) out.push(main.concat(sub).join(' '));
    } else if (parts.length === 1 && !/\?$/.test(raw)) {       // the if-part last, in a statement
      const w = norm(body).split(' ').filter(Boolean), at = [];
      for (let p = 0; p < w.length; p++) { const c = subAt(w, p); if (c) { at.push(p); p += c.split(' ').length - 1; } }
      if (at.length === 1 && at[0] >= 2 && !w.some(x => NO_SWAP_WORD.test(x))) {
        const p = at[0], c = subAt(w, p).split(' ').length, sub = w.slice(p), prev = w[p - 1];
        const blocked = NO_SWAP_BEFORE.test(prev) || (/^(me|us|him|her|them|you)$/.test(prev) && /^(ask|asks|asked|asking)$/.test(w[p - 2] || ''));
        if (!blocked && sub.length >= c + 2 && SUBJECT.concat(['the', 'my', 'our', 'your', 'his', 'her', 'their']).includes(sub[c])) out.push(sub.concat(w.slice(0, p)).join(' '));
      }
    }
    return out;
  }
  const orderSwaps = it => (it.answers || []).concat(it.also || []).flatMap(clauseSwaps);
  /* Word tiles for a fix or an upgrade item, so that a phone needs no typing: the words of the first answer, and up to
     four words of the sentence it started from that the answer does not use (the wrong forms). Null when the answer is
     not one short sentence. The built sentence is checked exactly as a typed one is. */
  const LOWER_FIRST = /^(the|a|an|he|she|it|we|they|you|my|our|his|her|their|your|this|that|these|those|there|here|what|why|when|where|who|how|which|is|are|was|were|am|do|does|did|can|could|will|would|should|shall|may|might|must|have|has|had|if|unless|yesterday|today|tomorrow|please|kindly|every|all|some|many|much|no|not|one|in|on|at|for|from|to|by|with|after|before|since|until|last|next|sorry|thanks|thank|yes|so|and|but|because|although|though|while|once|as|each|both|most|more|any|nobody|everyone|someone|something|nothing|everything|let|just|also|then|now|never|always|sometimes|usually|actually|maybe|hi|hello|dear)$/i;
  const tileWords = s => { const w = String(s || '').replace(/[“”"]/g, '').split(/\s+/).map(x => x.replace(/^[(\[]+|[.,!?;:)\]]+$/g, '')).filter(Boolean); if (w.length && LOWER_FIRST.test(w[0].replace(/'.*$/, '')) && !/^I('|$)/.test(w[0])) w[0] = w[0].toLowerCase(); return w; };
  function wordTiles(it) {
    if (!it || (it.t !== 'fix' && it.t !== 'upgrade')) return null;
    const ans = (it.answers || [])[0], from = it.t === 'fix' ? it.wrong : it.plain;
    if (typeof ans !== 'string' || sentencesOf(ans).length !== 1 || /[:;()\u2013\u2014/]/.test(ans)) return null;
    const tiles = tileWords(ans);
    if (tiles.length < 3 || tiles.length > 14 || !same(tiles.join(' '), ans)) return null;
    const left = tiles.map(x => x.toLowerCase()), extra = [];
    for (const x of tileWords(from)) { const k = left.indexOf(x.toLowerCase()); if (k >= 0) left.splice(k, 1); else if (extra.length < 4 && !extra.some(y => y.toLowerCase() === x.toLowerCase())) extra.push(x); }
    const all = tiles.concat(extra);
    if (!check(it, tiles.join(' '))) return null;
    return { tiles: all, end: (/[.?!]$/.exec(ans.trim()) || ['.'])[0] };
  }

  function check(it, a) {
    switch (it.t) {
      case 'choose': case 'hear': case 'stress': return a === it.answer;
      case 'fill': case 'dictate': return accepted(it).some(x => same(x, a));
      case 'fix': return !same(it.wrong, a) && it.answers.some(x => same(x, a));
      case 'order': { const t = Array.isArray(a) ? a.join(' ') : a; return it.answers.concat(it.also || []).some(x => same(x, t)) || orderSwaps(it).some(x => x === norm(t)); }
      case 'place': return Boolean(a) && a.gap === it.gap && a.word === it.word;
      case 'match': return Array.isArray(a) && a.length === it.left.length && a.every((r, i) => r === i);
      case 'say': case 'recall': return a === true;
      case 'build': return Array.isArray(a) && a.length === it.steps.length && it.steps.every((_, k) => checkStep(it, k, a[k]));
      case 'upgrade': return checkLine(it, a).ok;
      case 'role': return Array.isArray(a) && a.length === it.turns.length && it.turns.every((tn, k) => checkLine(tn, a[k]).ok);
      default: return false;
    }
  }
  /* The long types. A machine cannot judge free English, so each line is checked the way writing is:
       build    { start, steps: [{ add, answers[], bad[] }], why }   grow a sentence one block at a time; every step is typed whole
       upgrade  { ask, plain, answers[], need?, avoid?, bad[], why }   say a plain, rude or habit sentence the professional way
       role     { title, scene, who, turns: [{ they, ask, answers? | need?, avoid?, model, bad[] }], end?, why }   your side of a scene
     A line is right when it is one of the answers, or (when there is a `need` list) when it holds every need, hits no avoid,
     is not the sentence it started from and is long enough to be a sentence. `need` and `avoid` read like a writing task's. */
  const stepBefore = (it, k) => (k === 0 ? it.start : it.steps[k - 1].answers[0]);
  const checkStep = (it, k, a) => { const st = it.steps[k]; return Boolean(st) && typeof a === 'string' && !same(a, stepBefore(it, k)) && st.answers.some(x => same(x, a)); };
  const wordsIn = t => norm(t).split(' ').filter(Boolean).length;
  // An avoid phrase is looked for inside one stretch of a sentence, never across a full stop, a question mark or a comma:
  // "No, any developer can merge." does not hold the habit "no any". A phrase that itself has a comma is looked for in
  // whole sentences.
  const stretches = (text, re) => String(text || '').split(re).filter(x => norm(x));
  function avoidHit(text, list) {
    const parts = stretches(text, /[.!?,;:]+(?=\s|$)|\s[\u2013\u2014-]\s/), sents = stretches(text, /[.!?]+(?=\s|$)/);
    return (list || []).some(p => (/,/.test(p) ? sents : parts).some(x => holds(x, p)));
  }
  // One avoid entry against a text: true when the text holds the habit. `begins` looks at how a sentence starts, `any`
  // anywhere inside a stretch. With q: true only sentences that end with a question mark are looked at, read before
  // the punctuation is dropped: "How to fix it?" is the slip, "I know how to fix it." is not.
  function avoidFails(text, c) {
    const all = sentencesOf(text), sents = c.q ? all.filter(x => /\?["')\]]*$/.test(x)) : all;
    if (c.begins) return sents.some(x => c.begins.some(p => holds(x, p, true)));
    return avoidHit(c.q ? sents.join(' ') : text, c.any || []);
  }
  function ruleChecks(text, need, avoid) {
    const n = ' ' + norm(text) + ' ', sents = sentencesOf(text);
    const hasAny = list => list.some(p => holds(text, p));
    const begins = list => sents.some(s => list.some(p => holds(s, p, true)));
    return (need || []).map(c => ({ ok: c.re ? new RegExp(c.re).test(n.trim()) : c.begins ? begins(c.begins) : hasAny(c.any || []), text: c.label }))
      .concat((avoid || []).map(c => ({ ok: !avoidFails(text, c), text: c.label, avoid: true })));
  }
  // spec: an upgrade item or a role turn. Returns { ok, exact, checks: [{ ok, text }] } so the page can say what is missing.
  function checkLine(spec, a) {
    const text = typeof a === 'string' ? a.trim() : '';
    if (!text) return { ok: false, exact: false, checks: [{ ok: false, text: 'Write a sentence' }] };
    const from = spec.plain ? [{ ok: !same(text, spec.plain), text: 'Say it in a new way, not the sentence you started from' }] : [];
    const avoid = ruleChecks(text, [], spec.avoid);
    if ((spec.answers || []).some(x => same(x, text))) { const checks = from.concat(avoid); return { ok: checks.every(c => c.ok), exact: true, checks }; }
    if (!(spec.need || []).length) return { ok: false, exact: false, checks: from.concat([{ ok: false, text: 'Not one of the answers this item knows' }]) };
    const model = spec.model || (spec.answers || [])[0] || '', min = Math.max(3, Math.floor(wordsIn(model) * 0.4));
    const checks = from.concat([{ ok: wordsIn(text) >= min, text: `A full sentence: ${min} words or more` }], ruleChecks(text, spec.need, spec.avoid));
    return { ok: checks.every(c => c.ok), exact: false, checks };
  }
  function answerText(it) {
    switch (it.t) {
      case 'choose': return it.q && it.q.includes('___') ? it.q.replace('___', it.options[it.answer]) : it.options[it.answer];
      case 'hear': return it.options[it.answer];
      case 'stress': return it.syl.map((s, i) => i === it.answer ? s.toUpperCase() : s).join('-');
      case 'fill': return it.q.replace('___', it.answers[0]);
      case 'dictate': return it.say;
      case 'fix': case 'order': return it.answers[0];
      case 'place': return placeText(it);
      case 'match': return it.left.map((l, i) => `${l} ${it.right[i]}`).join(', ');
      case 'say': return it.text;
      case 'recall': return it.better;
      case 'build': return it.steps[it.steps.length - 1].answers[0];
      case 'upgrade': return it.answers[0];
      case 'role': return it.turns.map(tn => tn.model).join(' / ');
      default: return '';
    }
  }
  const sortedWords = s => norm(s).split(' ').filter(Boolean).sort().join(' ');
  // An upgrade or a role turn: every good line passes its own checker, every weak line is refused, need and avoid are well formed.
  function lineProblems(spec, what) {
    const p = [], str = v => typeof v === 'string' && v.trim().length > 0;
    (spec.need || []).concat(spec.avoid || []).forEach(c => { if (!str(c.label) || !(Array.isArray(c.any) || Array.isArray(c.begins) || str(c.re))) p.push('a need or avoid check needs a label and any, begins or re'); });
    const good = (spec.answers || []).concat(str(spec.model) ? [spec.model] : []);
    good.forEach(a => { const r = checkLine(spec, a); if (!r.ok) p.push(`the ${what} "${a}" fails its own check: ${r.checks.filter(c => !c.ok).map(c => c.text).join('; ')}`); });
    (spec.bad || []).forEach(b => { if (checkLine(spec, b).ok) p.push(`the weak line "${b}" is accepted`); });
    if (spec.plain && checkLine(spec, spec.plain).ok) p.push('the plain sentence is accepted');
    return p;
  }
  // Everything a machine can say about whether an item is well made. Returns a list of problems.
  function validate(it) {
    const p = [], str = v => typeof v === 'string' && v.trim().length > 0, list = v => Array.isArray(v) && v.length > 0 && v.every(str);
    if (!SECONDS[it.t]) return [`unknown type "${it.t}"`];
    if (['choose', 'fill', 'fix', 'order', 'place'].includes(it.t) && !str(it.why) && !(str(it.yes) && str(it.no))) p.push('no "why" explanation');
    if (it.t === 'choose' || it.t === 'hear') {
      if (!list(it.options) || it.options.length < 2 || it.options.length > 4) p.push('needs 2 to 4 options');
      else {
        if (new Set(it.options.map(o => o.trim())).size !== it.options.length) p.push('two options are the same');
        if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer >= it.options.length) p.push('answer is not an option index');
      }
      if (it.t === 'choose' && !str(it.q)) p.push('no question');
      if (it.t === 'hear' && (!str(it.say) || !list(it.options) || !same(it.options[it.answer] || '', it.say))) p.push('the word spoken must be the answer option');
    }
    if (it.t === 'stress') {
      if (!list(it.syl) || it.syl.length < 2) p.push('needs 2 or more syllables');
      else if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer >= it.syl.length) p.push('answer is not a syllable index');
      if (!str(it.w) || (list(it.syl) && it.syl.join('').toLowerCase() !== it.w.toLowerCase().replace(/[^a-z]/g, ''))) p.push('the syllables do not spell the word');
    }
    if (it.t === 'fill') {
      if (!str(it.q) || it.q.split('___').length !== 2) p.push('the question needs exactly one ___');
      if (!list(it.answers)) p.push('no answers'); else if (it.answers.some(a => norm(a).split(' ').length > 4)) p.push('a fill answer is longer than 4 words');
    }
    if (it.t === 'dictate') { if (!str(it.say)) p.push('nothing to say'); else if (norm(it.say).split(' ').length > 12) p.push('dictation longer than 12 words'); }
    if (it.t === 'fix') {
      if (!str(it.wrong)) p.push('no wrong sentence');
      if (!list(it.answers)) p.push('no answers'); else if (it.answers.some(a => same(a, it.wrong))) p.push('the wrong sentence is accepted as an answer');
    }
    if (it.t === 'order') {
      if (!list(it.tiles) || it.tiles.length < 3) p.push('needs 3 or more tiles');
      else if (!list(it.answers)) p.push('no answers');
      else {
        const tiles = sortedWords(it.tiles.join(' '));
        it.answers.concat(Array.isArray(it.also) ? it.also : []).forEach(a => { if (sortedWords(a) !== tiles) p.push(`the tiles cannot build "${a}"`); });
        if (it.also !== undefined && !list(it.also)) p.push('also: a list of other right orders, or leave it out');
        if (!same(orderText(it, norm(it.answers[0]).split(' ')), it.answers[0])) p.push('answer and tiles disagree');
      }
    }
    if (it.t === 'place') {
      if (!list(it.words) || it.words.length < 3) p.push('needs 3 or more words');
      else if (!Number.isInteger(it.gap) || it.gap < 0 || it.gap > it.words.length) p.push('gap is out of range');
      if (!str(it.word)) p.push('no word to place');
      if (it.options && (!list(it.options) || !it.options.includes(it.word))) p.push('the options do not include the word');
    }
    if (it.t === 'match') {
      if (!list(it.left) || !list(it.right) || it.left.length !== it.right.length || it.left.length < 3) p.push('needs 3 or more pairs');
      else if (new Set(it.right.map(norm)).size !== it.right.length) p.push('two right-hand entries are the same');
    }
    if (it.t === 'build') {
      if (!str(it.why)) p.push('no "why" explanation');
      if (!str(it.start)) p.push('no start sentence');
      if (!Array.isArray(it.steps) || it.steps.length < 2 || it.steps.length > 4) p.push('needs 2 to 4 steps');
      else it.steps.forEach((st, k) => {
        const at = `step ${k + 1}:`, before = stepBefore(it, k);
        if (!str(st.add)) p.push(`${at} no block to add`);
        if (!list(st.answers)) { p.push(`${at} no answers`); return; }
        if (!list(st.bad)) p.push(`${at} needs one or more wrong forms (bad) that must be refused`);
        st.answers.forEach(a => {
          if (str(st.add) && !(' ' + norm(a) + ' ').includes(' ' + norm(st.add) + ' ')) p.push(`${at} "${a}" does not hold the block "${st.add}"`);
          if (str(before) && same(a, before)) p.push(`${at} accepts the sentence before it`);
          if (str(before) && wordsIn(a) <= wordsIn(before)) p.push(`${at} "${a}" does not grow the sentence`);
          if (!/^[A-Z]/.test(a) || !/[.?!]$/.test(a)) p.push(`${at} "${a}" must be a full sentence with a capital and an end mark`);
        });
        (st.bad || []).forEach(b => { if (st.answers.some(a => same(a, b))) p.push(`${at} the wrong form "${b}" is accepted`); });
      });
    }
    if (it.t === 'upgrade') {
      if (!str(it.why)) p.push('no "why" explanation');
      if (!str(it.ask) || !str(it.plain)) p.push('needs ask (who and where) and plain (the sentence to change)');
      if (!list(it.answers) || it.answers.length < 2) p.push('needs 2 or more good answers');
      if (!list(it.bad)) p.push('needs one or more weak answers (bad) that must be refused');
      lineProblems(it, 'answer').forEach(m => p.push(m));
    }
    if (it.t === 'role') {
      if (!str(it.why)) p.push('no "why" explanation');
      if (!str(it.title) || !str(it.scene) || !str(it.who)) p.push('needs title, scene and who (the other person)');
      if (!Array.isArray(it.turns) || it.turns.length < 2 || it.turns.length > 4) p.push('needs 2 to 4 turns');
      else it.turns.forEach((tn, k) => {
        const at = `turn ${k + 1}:`;
        if (!str(tn.they) || !str(tn.ask) || !str(tn.model)) p.push(`${at} needs they (their line), ask (what you must say) and model`);
        if (!list(tn.answers) && !(Array.isArray(tn.need) && tn.need.length)) p.push(`${at} needs answers or a need list`);
        if (!list(tn.bad)) p.push(`${at} needs one or more weak lines (bad) that must be refused`);
        lineProblems(tn, 'model').forEach(m => p.push(`${at} ${m}`));
      });
      if (it.end !== undefined && !str(it.end)) p.push('end: their last line, or leave it out');
    }
    if (it.t === 'say' && !str(it.text)) p.push('nothing to say');
    if (it.t === 'recall' && (!str(it.said) || !str(it.better))) p.push('needs said and better');
    const right = it.t === 'choose' || it.t === 'hear' || it.t === 'stress' ? it.answer
      : it.t === 'place' ? { gap: it.gap, word: it.word } : it.t === 'match' ? (it.left || []).map((_, i) => i)
      : it.t === 'say' || it.t === 'recall' ? true
      : it.t === 'build' ? (it.steps || []).map(st => (st.answers || [])[0]) : it.t === 'upgrade' ? (it.answers || [])[0]
      : it.t === 'role' ? (it.turns || []).map(tn => tn.model) : accepted(it)[0];
    if (!p.length && !check(it, right)) p.push('its own answer is not accepted');
    return p;
  }
  // The same order every time for the same seed, and never the order given (which is the answer).
  function shuffle(list, seed) {
    let h = 2166136261; for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    const rnd = () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const idx = list.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    if (idx.length > 1 && idx.every((v, i) => v === i)) idx.push(idx.shift());
    return idx;
  }

  /* ---------------- content ---------------- */
  const WEEKS = {}, DAYS = {}, WORDS = {}, INDEX = {};
  const dayId = n => `d${String(n).padStart(3, '0')}`;
  // A week file hands its content over here. Every item gets its full id, which is what progress and the mistake bank save.
  function addWeek(n, W) {
    WEEKS[n] = W;
    const put = (it, id, src, day) => { if (!it.t) it.t = 'choose'; it.id = id; it.src = src; it.day = day; INDEX[id] = it; };
    for (const day of W.days) {
      const D = dayId(day.n);
      day.id = D; day.week = n; DAYS[day.n] = day;
      day.sound.def = (W.sounds || {})[day.sound.id] || null;
      day.story.questions.forEach((q, i) => put(q, `${D}.q${i + 1}`, 'story', day.n));
      put(day.pattern.predict, `${D}.pr`, 'predict', day.n);
      day.pattern.drills.forEach(k => put(k, `${D}.${k.k}`, 'drill', day.n));
      (day.use || []).forEach((x, i) => put(x, `${D}.u${i + 1}`, 'use', day.n));
      day.words.forEach(w => {
        WORDS[w.id] = w; w.day = day.n;
        put(w.quiz, `w.${w.id}.q`, 'word', day.n);
        w.review.forEach((r, i) => put(r, `w.${w.id}.r${i + 1}`, 'word', day.n));
      });
      day.sound.pairs.forEach((x, i) => put(x, `${D}.s${String(i + 1).padStart(2, '0')}`, 'sound', day.n));
      (day.sound.say || []).forEach((x, i) => put(x, `${D}.y${i + 1}`, 'sound', day.n));
    }
  }
  const sum = (list, f) => list.reduce((t, x) => t + f(x), 0);
  // Items that belong to no day (the first check): they get their ids here so that answers can be saved.
  function addItems(prefix, list, src) { list.forEach((it, i) => { if (!it.t) it.t = 'choose'; it.id = `${prefix}${String(i + 1).padStart(2, '0')}`; it.src = src; INDEX[it.id] = it; }); return list; }
  // The checkpoint test of a week: three drills from every day and one review item for two words of every day.
  function checkItems(W) {
    const out = [];
    for (const day of W.days) {
      ['k02', 'k05', 'k09'].forEach(k => { const it = day.pattern.drills.find(x => x.k === k); if (it) out.push(it); });
      day.words.slice(0, 2).forEach(w => out.push(w.review[1]));
    }
    return out;
  }
  // The grammar handbook (js/grammar.js). A topic's practice items get the ids gr.<topic>.01 ...; its score is the unit h.<topic>.
  const topicKey = id => `h.${id}`;
  const GR_JARGON = /\b(auxiliar|determiner|copula|participle|conjugat|gerund|infinitive|transitive|predicate|syntax|morpholog|subject-verb|adverb|adjective|preposition|stative|clause|tense\b|pronoun|modal)/i;
  // A topic of the grammar course (v: 2). The contract is content/english/grammar/README.md.
  const GR_BANNED = /\b(copula|conjugat|predicate|syntax|morpholog)/i;
  const GR_TYPES = ['choose', 'fill', 'fix', 'order', 'place', 'match', 'build', 'upgrade', 'dictate', 'say'];
  // A topic taught in numbered steps (content/english/grammar/README.md, "Steps").
  function checkSteps(t) {
    const p = [], s = v => typeof v === 'string' && v.trim().length > 0, list = (v, lo, hi) => Array.isArray(v) && v.length >= lo && v.length <= hi && v.every(s);
    const table = (k, at) => {
      if (!k || !list(k.cols, 2, 4) || !Array.isArray(k.rows) || k.rows.length < 2 || k.rows.length > 9 || !k.rows.every(r => Array.isArray(r) && r.length === k.cols.length && r.every(s))) p.push(`${at}: a table needs 2 to 4 cols and 2 to 9 rows of the same width`);
      else [].concat(...k.rows).forEach(c => { if ((c.match(/\*/g) || []).length % 2) p.push(`${at}: an odd * in "${c}"`); });
    };
    if (!Array.isArray(t.steps) || t.steps.length < 3 || t.steps.length > 12) return ['steps: 3 to 12'];
    table(t.glance, 'glance');
    t.steps.forEach((x, i) => {
      const at = `step ${i + 1}`;
      if (!s(x.name) || !list(x.say, 1, 4)) p.push(`${at}: needs name and say (1 to 4 short paragraphs)`);
      (x.tables || []).forEach(k => table(k, at));
      if (!(x.tables || []).length && !list(x.ex, 2, 6)) p.push(`${at}: needs a table or 2 to 6 examples`);
      if (x.not && !(s(x.not.wrong) && s(x.not.right) && !same(x.not.wrong, x.not.right))) p.push(`${at}: not needs wrong and right`);
      if (!Array.isArray(x.try) || x.try.length < 2 || x.try.length > 4) p.push(`${at}: try needs 2 to 4 quick checks`);
      else x.try.forEach(q => { if (!q || !s(q.q) || !list(q.options, 2, 4) || new Set(q.options).size !== q.options.length || !Number.isInteger(q.answer) || !q.options[q.answer] || !s(q.why)) p.push(`${at}: try needs q, 2 to 4 options, answer (0 = the first) and why`); });
    });
    if (!Array.isArray(t.daily) || t.daily.length < 2 || !t.daily.every(d => s(d.name) && list(d.ex, 2, 5))) p.push('daily: 2 or more groups of { name, ex: [2 to 5] }');
    if (!t.talk || !s(t.talk.title) || !Array.isArray(t.talk.lines) || t.talk.lines.length < 4 || !t.talk.lines.every(l => list(l, 2, 2))) p.push('talk: title and 4 or more lines of [who, text]');
    const n = (t.practice || []).length, adv = t.advPractice || [];
    if (!Array.isArray(adv) || new Set(adv).size !== adv.length || !adv.every(k => Number.isInteger(k) && k >= 1 && k <= n) || n - adv.length < 12) p.push('advPractice: practice numbers (1 = the first), with at least 12 basic ones left');
    const per = t.steps.map((_, i) => (t.practice || []).filter((q, k) => q.step === i + 1 && !adv.includes(k + 1)).length);
    per.forEach((c, i) => { if (c < 2) p.push(`step ${i + 1}: ${c} basic practice items with step: ${i + 1}, not 2 or more`); });
    return p;
  }
  function checkTopic2(t) {
    const p = [], s = v => typeof v === 'string' && v.trim().length > 0, plain = [], arr = (v, lo, hi) => Array.isArray(v) && v.length >= lo && v.length <= hi;
    const wc = x => String(x).trim().split(/\s+/).length;
    if (!/^[a-z][a-z0-9-]{1,30}$/.test(t.id || '')) p.push('bad id');
    if (!s(t.name) || !s(t.title) || !s(t.use) || !s(t.hook)) p.push('needs name, title, use and hook');
    if (s(t.hook) && wc(t.hook) > 30) p.push('hook: more than 30 words');
    if (!['core', 'next', 'polish'].includes(t.level)) p.push('level: core, next or polish');
    if (t.needs !== undefined && !(Array.isArray(t.needs) && t.needs.every(s))) p.push('needs: a list of topic ids');
    if (t.see !== undefined && !(Array.isArray(t.see) && t.see.every(x => /^[tlu]:[a-z0-9-]+$/.test(x)))) p.push('see: a list of t:<topic>, l:<list> or u:<book unit>');
    if (!arr(t.form, 3, 13) || !t.form.every(r => Array.isArray(r) && r.length === 3 && r.every(s))) p.push('form: 3 to 13 rows of [who or when, form, example]');
    if (t.anim !== undefined) checkAnim(t.anim).forEach(m => p.push(m));
    if (t.steps !== undefined) {
      checkSteps(t).forEach(m => p.push(m));
      t.steps.forEach((x, i) => [].concat(x.say || [], x.tip || [], (x.try || []).map(q => q.why || ''), (x.tables || []).map(k => k.note || '')).forEach(y => plain.push([`step ${i + 1}`, y])));
      if (!arr(t.rules, 1, 14) || t.rules.some(r => !r.more)) p.push('rules: with steps, only advanced rules (more: true), 1 to 14');
    } else if (!arr(t.rules, 3, 14)) p.push('rules: 3 to 14');
    else if (t.rules.filter(r => !r.more).length < 2) p.push('rules: at least 2 main rules (without more: true)');
    (t.rules || []).forEach((r, i) => {
      if (!s(r.r) || !arr(r.ex, 1, 4) || !r.ex.every(s)) p.push(`rule ${i + 1}: needs r and 1 to 4 examples`);
      if (r.not !== undefined && (!s(r.not) || (r.ex || []).some(e => same(e, r.not)))) p.push(`rule ${i + 1}: "not" must be a wrong sentence, different from the examples`);
      if (r.more !== undefined && r.more !== true) p.push(`rule ${i + 1}: more is true or left out`);
      plain.push([`rule ${i + 1}`, r.r]);
    });
    if (t.uses !== undefined && (!Array.isArray(t.uses) || t.uses.length < 2 || t.uses.length > 7 || t.uses.some(x => typeof x !== 'string' || !x.trim() || x.length > 60))) p.push('uses: 2 to 7 short lines, 60 letters at most each');
    if (t.when !== undefined) {
      const w = t.when || {};
      if (!arr(w.yes, 2, 7) || !w.yes.every(x => s(x.name) && s(x.r) && arr(x.ex, 1, 4) && x.ex.every(s))) p.push('when.yes: 2 to 7 uses, each with name, r and 1 to 4 examples');
      else w.yes.forEach((x, i) => plain.push([`when ${i + 1}`, x.r]));
      if (w.no !== undefined && (!arr(w.no, 1, 4) || !w.no.every(x => s(x.name) && s(x.ex) && s(x.t)))) p.push('when.no: 1 to 4 of { name, ex, t: topic id }');
      if (w.words !== undefined && !s(w.words)) p.push('when.words must be text');
    }
    if (t.vs !== undefined) {
      if (!arr(t.vs, 1, 3)) p.push('vs: 1 to 3 comparisons, or leave it out');
      else t.vs.forEach((v, i) => {
        if (!s(v.title) || !arr(v.cols, 2, 2) || !v.cols.every(s)) p.push(`vs ${i + 1}: needs title and cols [first form, second form]`);
        if (!arr(v.rows, 2, 8) || !v.rows.every(r => Array.isArray(r) && r.length === 3 && r.every(s))) p.push(`vs ${i + 1}: 2 to 8 rows of [first, second, what changes]`);
        if (v.tip !== undefined) { if (!s(v.tip)) p.push(`vs ${i + 1}: tip must be text`); else plain.push([`vs ${i + 1} tip`, v.tip]); }
      });
    }
    if (t.say !== undefined) {
      if (!arr(t.say, 1, 6)) p.push('say: 1 to 6 points, or leave it out');
      else t.say.forEach((r, i) => { if (!s(r.r) || !arr(r.ex, 1, 4) || !r.ex.every(s)) p.push(`say ${i + 1}: needs r and 1 to 4 examples`); else plain.push([`say ${i + 1}`, r.r]); });
    }
    if (!arr(t.traps, 2, t.steps ? 10 : 8) || !t.traps.every(x => s(x.wrong) && s(x.right) && s(x.note) && !same(x.wrong, x.right))) p.push('traps: 2 to 8, each with wrong, right, note');
    (t.traps || []).forEach((x, i) => { if (x.habit !== undefined && x.habit !== true) p.push(`trap ${i + 1}: habit is true or left out`); plain.push([`trap ${i + 1}`, x.note || '']); });
    const pr = t.practice || [];
    if (pr.length < 16 || pr.length > (t.steps ? 48 : 30)) p.push(`practice: ${pr.length} items, not 16 to ${t.steps ? 48 : 30}`);
    if (new Set(pr.map(x => x.t)).size < 5) p.push('practice: fewer than 5 exercise types');
    if (pr.filter(x => x.t === 'choose').length > Math.floor(pr.length * 0.4)) p.push('practice: more than 40% "choose" items');
    if (pr.filter(x => x.stage === 1).length < 3) p.push('practice: fewer than 3 stage 1 items (does the learner understand the idea?)');
    if (pr.filter(x => x.stage === 3).length < 4) p.push('practice: fewer than 4 stage 3 items (using it in context)');
    pr.forEach((it, i) => {
      const k = `practice ${i + 1}`;
      if (!GR_TYPES.includes(it.t)) p.push(`${k}: type "${it.t}" is not allowed here`);
      if (![1, 2, 3].includes(it.stage)) p.push(`${k}: stage 1, 2 or 3`);
      validate(Object.assign({ id: 'x' }, it)).forEach(m => p.push(`${k}: ${m}`));
      if (it.t !== 'say' && !s(it.why)) p.push(`${k}: no why`);
      if (s(it.why)) plain.push([k, it.why]);
    });
    if (!arr(t.tasks, 1, 2)) p.push('tasks: 1 or 2 (write or speak, about the learner\'s own work)');
    else t.tasks.forEach((x, i) => {
      const k = `task ${i + 1}`;
      if (!['speak', 'write'].includes(x.kind)) p.push(`${k}: kind must be speak or write`);
      if (!s(x.ask)) p.push(`${k}: no ask`);
      if (!s(x.model)) p.push(`${k}: no model answer`); else if (wc(x.model) > 190) p.push(`${k}: model longer than 190 words`);
      if (!arr(x.checklist, 3, 3) || !x.checklist.every(s)) p.push(`${k}: a checklist of exactly 3 things`);
      if (x.kind === 'speak' && !(Number.isInteger(x.secs) && x.secs >= 15 && x.secs <= 150)) p.push(`${k}: secs 15 to 150`);
      if (x.kind === 'write' && !(Number.isInteger(x.min) && x.min >= 1 && x.min <= 12)) p.push(`${k}: min (sentences) 1 to 12`);
    });
    if (!arr(t.probe, 1, 3) || !t.probe.every(n => Number.isInteger(n) && n >= 1 && n <= pr.length && pr[n - 1] && pr[n - 1].stage > 1 && pr[n - 1].t !== 'say')) p.push('probe: 1 to 3 practice numbers (1 = the first item) of stage 2 or 3 items that show whether the topic is known');
    plain.push(['use', t.use || ''], ['hook', t.hook || '']);
    for (const [where, text] of plain) {
      if (GR_BANNED.test(text)) p.push(`${where}: uses a term outside the glossary: "${text}"`);
      for (const sent of String(text).split(/(?<=[.!?])\s+/)) if (sent.split(/\s+/).length > 28) p.push(`${where}: a sentence is longer than 28 words`);
    }
    if (/[\u2014\u2013]/.test(JSON.stringify(t))) p.push('uses a long dash: use a colon, a comma or two sentences');
    return p;
  }
  function checkTopic(t) {
    const p = [], s = v => typeof v === 'string' && v.trim().length > 0, plain = [];
    if (t.v === 2) return checkTopic2(t);
    if (!/^[a-z][a-z0-9-]{1,30}$/.test(t.id || '')) p.push('bad id');
    if (!s(t.title) || !s(t.use)) p.push('needs title and use');
    if (!Array.isArray(t.form) || t.form.length < 3 || t.form.length > (t.terms ? 13 : 8) || !t.form.every(r => Array.isArray(r) && r.length === 3 && r.every(s))) p.push('form: 3 to 8 rows of [who or when, form, example] (13 for a topic with terms: true)');
    if (t.name !== undefined && !s(t.name)) p.push('name must be text');
    if (t.anim !== undefined) checkAnim(t.anim).forEach(m => p.push(m));
    if (!Array.isArray(t.rules) || t.rules.length < 5 || t.rules.length > 8) p.push('rules: 5 to 8');
    (t.rules || []).forEach((r, i) => {
      if (!s(r.r) || !Array.isArray(r.ex) || r.ex.length < 1 || r.ex.length > 3 || !r.ex.every(s)) p.push(`rule ${i + 1}: needs r and 1 to 3 examples`);
      if (r.not !== undefined && (!s(r.not) || (r.ex || []).some(e => same(e, r.not)))) p.push(`rule ${i + 1}: "not" must be a wrong sentence, different from the examples`);
      plain.push([`rule ${i + 1}`, r.r]);
    });
    if (!Array.isArray(t.traps) || t.traps.length < 2 || t.traps.length > 4 || !t.traps.every(x => s(x.wrong) && s(x.right) && s(x.note) && !same(x.wrong, x.right))) p.push('traps: 2 to 4, each with wrong, right, note');
    (t.traps || []).forEach((x, i) => plain.push([`trap ${i + 1}`, x.note || '']));
    const pr = t.practice || [];
    if (pr.length !== 12) p.push(`practice: ${pr.length} items, not 12`);
    if (new Set(pr.map(x => x.t)).size < 4) p.push('practice: fewer than 4 exercise types');
    if (pr.filter(x => x.t === 'choose').length > 5) p.push('practice: more than 5 "choose" items');
    pr.forEach((it, i) => {
      const k = `practice ${i + 1}`;
      if (!['choose', 'fill', 'fix', 'order', 'place'].includes(it.t)) p.push(`${k}: type "${it.t}" is not allowed here`);
      validate(Object.assign({ id: 'x' }, it)).forEach(m => p.push(`${k}: ${m}`));
      if (!s(it.why)) p.push(`${k}: no why`);
      plain.push([k, it.why || '']);
    });
    plain.push(['use', t.use || '']);
    for (const [where, text] of plain) {
      if (!t.terms && GR_JARGON.test(text)) p.push(`${where}: uses a grammar term a learner may not know: "${text}"`);
      for (const sent of String(text).split(/(?<=[.!?])\s+/)) if (sent.split(/\s+/).length > 28) p.push(`${where}: a sentence is longer than 28 words`);
    }
    return p;
  }
  /* ---------------- the grammar course: the path, a practice run, a topic's state, the gap check, the glossary, search ----------------
     Nothing here needs a page, so the page and check.js use the same rules.
     A topic's record is h.<id> in english.p: { s: practised, a: one mark per practice item by position ('1' right at the
     last try, '0' wrong, '-' not answered), k: [right, items] }. A wrong answer is also the mistake x.gr.<id>.NN. */
  const GR_LEVELS = ['core', 'next', 'polish'];
  const GR_STAGES = ['Understand', 'Form', 'Use'];
  const GR_RUN = 10;                                                          // questions in one practice run
  const GR_PASS = 0.6;                                                        // the share of the answered questions that must be right
  // Practised: ten answers (or all of them) and six in ten of them right. Ten wrong answers are not practice done.
  const grPassed = a => { const seen = a.replace(/-/g, '').length, right = a.replace(/[^1]/g, '').length; return a.length > 0 && seen >= Math.min(a.length, GR_RUN) && right >= Math.ceil(seen * GR_PASS); };
  const grLevel = t => (GR_LEVELS.includes(t.level) ? t.level : 'core');      // a topic in the old shape has no level
  const grTopics = G => G.groups.flatMap(g => g.topics);
  // The recommended order: every core topic in the order of the syllabus, then the "next" ones, then polish.
  const grPath = G => GR_LEVELS.flatMap(l => grTopics(G).filter(t => grLevel(t) === l));
  const grItemId = (t, i) => `gr.${t.id}.${String(i + 1).padStart(2, '0')}`;
  // The marks of a topic, one per practice item. A record saved before marks were kept has only its best score: its
  // items then count as right, except the ones still open in the mistake bank.
  function grAnswers(P, t) {
    const st = P[topicKey(t.id)], n = t.practice.length;
    let a = st && typeof st.a === 'string' ? st.a : null;
    if (a === null) {
      a = '';
      const old = st && st.s && Array.isArray(st.k) ? Math.min(n, st.k[1]) : 0;
      for (let i = 0; i < old; i++) { const x = P[`x.${grItemId(t, i)}`]; a += x && x.s && !x.r && !x.f ? '0' : '1'; }
    }
    return a.replace(/[^01]/g, '-').slice(0, n).padEnd(n, '-');
  }
  // One answer to practice item i (0 = the first). The topic counts as practised (s) once grPassed holds; it then stays so.
  function grAnswer(P, t, i, ok, today) {
    if (!(Number.isInteger(i) && i >= 0 && i < t.practice.length)) return null;
    const key = topicKey(t.id), a = grAnswers(P, t).split(''), old = P[key] || {};
    a[i] = ok ? '1' : '0';
    P[key] = Object.assign(old, { s: Boolean(old.s) || grPassed(a.join('')), d: old.d || today, r: true, v: 0, n: null, a: a.join(''), k: [a.filter(c => c === '1').length, a.length] });
    return P[key];
  }
  // The next practice run: about ten questions in stage order (understand, form, use). Questions not answered yet
  // come first, about three, four and three from the stages; a small rest joins the run so that no run is tiny. When
  // every question has been answered, a run is the ones last answered wrong, filled up with others.
  // a: the marks. Returns { ids: positions in t.practice, kind: 'new' | 'again', left: not answered after this run }.
  function grRun(t, a, size, rnd) {
    size = size || GR_RUN; rnd = rnd || Math.random;
    const all = t.practice.map((it, i) => ({ i, stage: [1, 2, 3].includes(it.stage) ? it.stage : 2 }));
    // Questions on the advanced part wait until every basic one has been answered.
    const adv = new Set(t.advPractice || []), unseen = all.filter(x => a[x.i] === '-'), basic = unseen.filter(x => !adv.has(x.i + 1));
    const fresh = basic.length ? basic : unseen, inOrder = l => l.sort((p, q) => p.stage - q.stage || p.i - q.i).map(x => x.i);
    if (!fresh.length) {
      const missed = all.filter(x => a[x.i] === '0'), rest = all.filter(x => a[x.i] !== '0').map(x => [rnd(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
      return { ids: inOrder(missed.slice(0, size).concat(rest.slice(0, Math.max(0, size - missed.length)))), kind: 'again', left: 0 };
    }
    let take = fresh;
    if (fresh.length > size + 3) {
      const by = s => fresh.filter(x => x.stage === s), want = [Math.round(size * 0.3), Math.round(size * 0.4)]; want.push(size - want[0] - want[1]);
      take = [1, 2, 3].flatMap((s, k) => by(s).slice(0, want[k]));
      for (const s of [2, 3, 1]) if (take.length < size) take = take.concat(by(s).filter(x => !take.includes(x)).slice(0, size - take.length));
    }
    return { ids: inOrder(take.slice()), kind: 'new', left: unseen.length - take.length };
  }
  // The steps of a topic taught in steps, from sd in its record (one mark per step, '1' done): which are done, how many,
  // and the next one to do (its position, or -1 when every step is done).
  function grSteps(P, t) {
    const sd = String((P[topicKey(t.id)] || {}).sd || ''), done = (t.steps || []).map((_, i) => sd[i] === '1');
    return { done, n: done.length, count: done.filter(Boolean).length, next: done.indexOf(false) };
  }
  function grStepDone(P, t, i, today) {
    if (!(Number.isInteger(i) && i >= 0 && i < (t.steps || []).length)) return null;
    const key = topicKey(t.id), done = grSteps(P, t).done; done[i] = true;
    P[key] = Object.assign(P[key] || { s: false, d: today, r: true, v: 0, n: null }, { sd: done.map(x => (x ? '1' : '0')).join('') });
    return P[key];
  }
  // The state of a topic, from its marks and the mistake bank: new (nothing answered), started (fewer than ten answers,
  // or fewer than six in ten of them right), practised, strong (four in five of all its questions right at the last
  // try), review (one of its mistakes is due today). done: practised with a real score, so the path moves on; once
  // reached it is kept (s in the record). low: enough answers, too few right. stages: right, seen and all, per stage.
  function grStatus(P, t, today) {
    const a = grAnswers(P, t), n = a.length, seen = a.replace(/-/g, '').length, right = a.replace(/[^1]/g, '').length;
    let open = 0, due = 0;
    for (let i = 0; i < n; i++) { const x = P[`x.${grItemId(t, i)}`]; if (x && x.s && !x.r && !x.f) { open++; if (R.isDue(x, today)) due++; } }
    const rec = P[topicKey(t.id)], enough = n > 0 && seen >= Math.min(n, GR_RUN), done = Boolean(rec && rec.s) || grPassed(a);
    const st = due ? 'review' : !seen ? 'new' : right >= Math.ceil(n * 0.8) ? 'strong' : done ? 'practised' : 'started';
    const stages = [1, 2, 3].map(s => { const ix = t.practice.map((it, i) => (it.stage === s ? i : -1)).filter(i => i >= 0); return { of: ix.length, seen: ix.filter(i => a[i] !== '-').length, right: ix.filter(i => a[i] === '1').length }; });
    return { st, n, seen, right, open, due, done, low: enough && !done, stages, a };
  }
  // "Find your gaps": for every topic with probes, the question that best shows whether the topic is known, and a
  // second one to confirm a right answer to a question that can be guessed (a choice among a few options).
  const grProbes = topics => topics.map(t => { const ids = (Array.isArray(t.probe) ? t.probe : []).map(n => n - 1).filter(i => t.practice[i]); return { t, first: ids.length ? ids[0] : null, second: ids.length > 1 ? ids[1] : null }; }).filter(x => x.first !== null);
  const grGuessable = it => it.t === 'choose';
  // The glossary (GRAMMAR.terms) inside a line of explanation: the pieces of the text, a term marked with its key.
  // The longest term wins ("past participle" before "participle"), a plural counts, and work phrases that only look
  // like a term do not ("the subject line", "continuous integration").
  const GR_NOT_TERM = /^(subject lines?|subject of (the|an|your|this) (email|message)|continuous (integration|delivery|deployment)|object (store|storage)|active (branch|users?|session|directory))\b/i;
  const termRes = new Map();
  function termParts(text, terms) {
    const keys = Object.keys(terms || {}); text = String(text == null ? '' : text);
    if (!keys.length || !text) return [{ text }];
    let re = termRes.get(terms);
    if (!re) { re = new RegExp(`\\b(${keys.slice().sort((a, b) => b.length - a.length).map(escRe).join('|')})(?:e?s)?\\b`, 'gi'); termRes.set(terms, re); }
    const out = []; let at = 0, m; re.lastIndex = 0;
    while ((m = re.exec(text))) {
      if (GR_NOT_TERM.test(text.slice(m.index))) continue;
      if (m.index > at) out.push({ text: text.slice(at, m.index) });
      out.push({ text: m[0], term: keys.find(k => k.toLowerCase() === m[1].toLowerCase()) });
      at = m.index + m[0].length;
    }
    if (at < text.length) out.push({ text: text.slice(at) });
    return out;
  }
  // What the device voice says for an example as it is printed: a note in brackets is shown, not spoken ("She works
  // here. (not: work)"), "/" or an arrow between two forms becomes a pause, and marks of stress are dropped. An empty
  // answer means there is nothing to say (a note alone, or a line that holds a sound hint): the page shows it as text.
  const GR_ABBR = new Set('API UI QA OK CEO URL AWS UPI ETA EOD ASAP JSON CI ID OTP UAT RAM OS AI IT US UK USA EMI AM REST JIRA HTML IDE IOS MVP KPI OKR SLA RCA POC FAQ FYI NDA ROI SEO UX PTO EU UAE PII SSO IP MBA PFA INR HDMI'.split(' '));
  function sayable(x) {
    let s = String(x == null ? '' : x).replace(/\([^)]*\)|\[[^\]]*\]/g, ' ').trim();
    s = s.replace(/^([^:]{1,40}):\s+\S*[A-Za-z]-\S*$/, '$1');                                              // "a bug: uh-BUG": the phrase, not its sound hint
    if (/(^|\s)(?=[A-Za-z'-]*[A-Z]{2})(?=[A-Za-z'-]*[a-z])[A-Za-z']+(-[A-Za-z']+)+(?![A-Za-z'-])/.test(s)) return '';        // a sound hint inside a sentence ("We SHUUD-uh checked"): shown, never spoken
    s = s.replace(/(^|[.?!]\s+)Written:[^.?!]*[.?!]\s*(?=\S)/g, '$1').replace(/(^|[.?!]\s+)[A-Z][a-z]+:\s+/g, '$1');   // "Written: 5 May. Said: the fifth of May."
    s = s.replace(/\s*(\/|\u2192|->|=>)\s*/g, ', ').replace(/[*~|_]+/g, ' ');
    // Capitals that mark the strong word ("Yes, I HAVE", "rePORT") are for the eye: a voice may spell them out.
    s = s.replace(/[A-Za-z][A-Za-z']+/g, w => (/^[A-Z']+$/.test(w) ? (GR_ABBR.has(w) || !/[AEIOUY]/.test(w) ? w : w.toLowerCase()) : /^[A-Z]{2,}s$/.test(w) ? w : /^[a-z]+[A-Z]|^[A-Z]{2,}[a-z]/.test(w) ? w.toLowerCase() : w));
    return s.replace(/\s+([,.?!])/g, '$1').replace(/([.?!]),\s*/g, '$1 ').replace(/\s+/g, ' ').replace(/^[,\s]+|[,\s]+$/g, '');
  }
  // Search the grammar course. A sentence typed the way it is often said ("since two years", "explain me") finds the
  // common mistake that holds it, and so the topic. A hit is { t, kind: 'topic' | 'trap' | 'rule' | 'drill', i, wrong,
  // right, note, habit, score }, the best first. A wrong sentence scores 3 when it holds the whole phrase, 2 when it holds
  // every word, 1 when it shares the faulty pair of words (a pair the wrong sentence has and the right one has not).
  const GR_STOP = new Set('i you he she it we they am is are was were be have has had do does did the a an to of in on at and or will not this that my your'.split(' '));
  function grFind(G, query, max) {
    const q = norm(query), qw = q.split(' ').filter(Boolean), out = [];
    if (q.length < 2 || !qw.length) return out;
    const pairs = w => w.slice(0, -1).map((x, i) => `${x} ${w[i + 1]}`), qPairs = new Set(pairs(qw));
    const phrase = text => (' ' + norm(text) + ' ').includes(' ' + q + ' ');
    const wrongScore = (wrong, right) => {
      const w = norm(wrong).split(' '), r = norm(right || '').split(' ');
      if (qw.length === 1) return w.includes(q) && !r.includes(q) && !GR_STOP.has(q) ? 3 : 0;
      if (phrase(wrong)) return 3;
      if (qw.every(x => w.includes(x))) return 2;
      const good = new Set(pairs(r));
      return pairs(w).some(p => qPairs.has(p) && !good.has(p) && !p.split(' ').every(x => GR_STOP.has(x))) ? 1 : 0;
    };
    const soft = text => { const n = norm(text); return phrase(text) ? 3 : qw.length > 1 && qw.every(x => (' ' + n + ' ').includes(' ' + x + ' ')) ? 2 : q.length >= 3 && n.includes(q) ? 1 : 0; };
    for (const t of grTopics(G)) {
      // A little word alone ("the", "have") finds a topic by its name only: it stands in the text of every topic.
      const little = qw.length === 1 && (GR_STOP.has(q) || q.length < 4);
      const head = little ? (phrase(t.name || '') ? 3 : 0) : Math.max(soft(t.name || ''), soft(t.title || '')), body = little ? 0 : Math.max(phrase(t.use || '') ? 1 : 0, phrase(t.hook || '') ? 1 : 0);
      if (head || body) out.push({ t, kind: 'topic', score: head ? head + 4 : body });
      (t.traps || []).forEach((x, i) => { const w = wrongScore(x.wrong, x.right), r = qw.length > 1 && (phrase(x.right) || phrase(x.note)) ? 1 : 0; if (w || r) out.push({ t, kind: 'trap', i, wrong: x.wrong, right: x.right, note: x.note, habit: Boolean(x.habit), score: w ? w + 1 : r }); });
      (t.steps || []).forEach((x, i) => { const w = x.not ? wrongScore(x.not.wrong, x.not.right) : 0; if (w) out.push({ t, kind: 'rule', step: i + 1, i, wrong: x.not.wrong, right: x.not.right, note: x.say[0], score: w + 0.5 }); });
      (t.rules || []).forEach((x, i) => { const w = x.not ? wrongScore(x.not, x.ex[0]) : 0; if (w) out.push({ t, kind: 'rule', i, wrong: x.not, right: x.ex[0], note: x.r, score: w + 0.5 }); });
      (t.practice || []).forEach((x, i) => { if (x.t !== 'fix') return; const w = wrongScore(x.wrong, x.answers[0]); if (w > 1) out.push({ t, kind: 'drill', i, wrong: x.wrong, right: x.answers[0], note: x.why || '', habit: !x.err, score: w }); });
    }
    // The same wrong sentence is often a trap, a rule's "not" and a drill: keep its best hit. A drill is only a second
    // wording of a mistake, so it is dropped where its topic already answers with a common mistake or a rule.
    const seen = new Set(), named = new Set(out.filter(h => h.kind === 'trap' || h.kind === 'rule').map(h => h.t.id));
    const best = out.filter(h => h.kind !== 'drill' || !named.has(h.t.id)).sort((a, b) => b.score - a.score).filter(h => { const k = h.kind === 'topic' ? `t ${h.t.id}` : `w ${norm(h.wrong)}`; if (seen.has(k)) return false; seen.add(k); return true; });
    return best.slice(0, max || 12);
  }
  const checkKey = week => `c.w${String(week).padStart(2, '0')}`;
  // Testing out. Each of a week's patterns runs two days: pattern i of week w is taught on days 2i+1 and 2i+2 of that week.
  // A pattern is known when every first-check item that names it (p: [week, index]) was answered right. Its days then
  // offer to skip the lesson and drills; nothing is hidden. errors: the first check's error items; miss: the ids missed.
  const patternDays = (week, i) => [(week - 1) * 6 + 2 * i + 1, (week - 1) * 6 + 2 * i + 2];
  function knownDays(errors, miss) {
    const missed = new Set(miss || []), right = {};
    for (const it of errors || []) { if (!it.p || !it.id) continue; const k = it.p.join('-'); right[k] = right[k] !== false && !missed.has(it.id); }
    const out = new Map();
    for (const [k, ok] of Object.entries(right)) if (ok) { const [w, i] = k.split('-').map(Number); patternDays(w, i).forEach(d => out.set(d, [w, i])); }
    return out;
  }

  /* ---------------- writing ----------------
     A machine cannot mark free writing. It can check the shape: enough sentences, capitals, end marks, and that
     the day's pattern is there. task: { min, need: [{ label, any | start (+ n) | re }], avoid: [{ label, any | begins }] }
     `begins` flags a phrase only where a sentence starts with it: "How to fix it?" but not "I know how to fix it." */
  const sentencesOf = text => (String(text || '').replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || []).map(s => s.trim()).filter(Boolean);
  function checkWriting(task, text) {
    const sents = sentencesOf(text), n = ' ' + norm(text) + ' ', min = task.min || 2, out = [];
    const hasAny = list => list.some(p => holds(text, p));
    out.push({ ok: sents.length >= min, text: `${min} sentences or more (you wrote ${sents.length})` });
    if (sents.length) {
      out.push({ ok: sents.every(s => /^["'(]?[A-Z0-9]/.test(s)), text: 'Every sentence starts with a capital letter' });
      out.push({ ok: sents.every(s => /[.!?]["')\]]*$/.test(s)), text: 'Every sentence ends with a full stop or a question mark' });
      out.push({ ok: !/(^|[\s"(])i(?=[\s'’.,!?]|$)/.test(String(text)), text: '"I" is a capital letter every time' });
    }
    for (const c of task.need || []) {
      const hit = c.re ? new RegExp(c.re).test(n.trim()) : c.start ? sents.filter(s => c.start.includes(norm(s).split(' ')[0])).length >= (c.n || 1) : hasAny(c.any);
      out.push({ ok: hit, text: c.label });
    }
    const begins = list => sents.some(s => list.some(p => holds(s, p, true)));
    for (const c of task.avoid || []) out.push({ ok: !avoidFails(text, c), text: c.label });
    return { sentences: sents.length, words: norm(text).split(' ').filter(Boolean).length, checks: out, ok: out.every(x => x.ok) };
  }
  // Seconds per step of a day, and the total with a warm-up of `warm` items.
  function dayTime(day, warm) {
    const words = parseStory(day.story).words.length, listen = words / 2.2;      // about 130 words a minute
    const t = {
      warm: (warm || 0) * 18,
      story: listen + 20 + sum(day.story.questions, q => SECONDS[q.t]),
      pattern: 75 + SECONDS.choose + sum(day.pattern.drills, k => SECONDS[k.t]),
      use: sum(day.use || [], itemSecs),
      words: sum(day.words, w => 22 + SECONDS[w.quiz.t]),
      sound: 60 + sum(day.sound.pairs, x => SECONDS[x.t]) + sum(day.sound.say || [], x => SECONDS[x.t]),
      read: listen * 3 + 60,                                                       // hear or shadow once, record, look at the feedback
      write: day.write ? 120 : 0,
      speak: 150,
    };
    t.total = t.warm + t.story + t.pattern + t.use + t.words + t.sound + t.read + t.write + t.speak;
    return t;
  }

  /* ---------------- reading aloud ---------------- */
  // Line up what the machine heard with the text. `free` marks words that match anything (names).
  function align(target, heard, free) {
    const n = target.length, m = heard.length, W = m + 1;
    const D = new Uint16Array((n + 1) * W);
    for (let j = 0; j <= m; j++) D[j] = j;
    for (let i = 1; i <= n; i++) {
      D[i * W] = i;
      for (let j = 1; j <= m; j++) {
        const hit = target[i - 1] === heard[j - 1] || (free && free[i - 1]);
        D[i * W + j] = Math.min(D[(i - 1) * W + j - 1] + (hit ? 0 : 1), D[(i - 1) * W + j] + 1, D[i * W + j - 1] + 1);
      }
    }
    const out = new Array(n);
    let i = n, j = m;
    while (i > 0) {
      const hit = j > 0 && (target[i - 1] === heard[j - 1] || (free && free[i - 1]));
      if (j > 0 && D[i * W + j] === D[(i - 1) * W + j - 1] + (hit ? 0 : 1)) { out[i - 1] = { ok: Boolean(hit), heard: heard[j - 1], at: j - 1 }; i--; j--; }
      else if (D[i * W + j] === D[(i - 1) * W + j] + 1) { out[i - 1] = { ok: false, heard: null, at: -1 }; i--; }
      else j--;
    }
    return out;
  }
  // parsed: from parseStory. heardText: what the machine wrote down. Names are lined up but not scored.
  function scoreReading(parsed, heardText) {
    const target = [], owner = [], free = [];
    parsed.words.forEach((w, i) => norm(w.w).split(' ').filter(Boolean).forEach(x => { target.push(x); owner.push(i); free.push(w.name); }));
    const heard = norm(heardText).split(' ').filter(Boolean);
    const a = align(target, heard, free);
    const per = parsed.words.map(() => ({ ok: true, heard: [], at: -1 }));
    a.forEach((x, k) => { const p = per[owner[k]]; if (!x.ok) p.ok = false; if (x.heard) p.heard.push(x.heard); if (x.at >= 0) p.at = x.at; });
    const missed = [];
    let scored = 0, ok = 0;
    parsed.words.forEach((w, i) => {
      if (w.name) return;
      scored++;
      if (per[i].ok) ok++; else missed.push({ i, w: w.w.replace(/^["(]+|[.,!?;:")]+$/g, ''), heard: per[i].heard.join(' ') || null });
    });
    return { scored, ok, pct: scored ? Math.round(100 * ok / scored) : 0, missed, per, heard };
  }
  const PACE = [
    [100, 'slow', 'slow, which is fine while you learn'], [120, 'careful', 'a careful pace'],
    [151, 'clear', 'a clear pace'], [171, 'fast', 'a little fast'], [Infinity, 'toofast', 'too fast to be clear'],
  ];
  function pace(words, secs) {
    if (!secs || secs < 1) return null;
    const wpm = Math.round(words / secs * 60), row = PACE.find(r => wpm < r[0]);
    return { wpm, key: row[1], text: row[2] };
  }
  // env: loudness per frame of dt seconds. Finds where the voice starts and ends and the silences inside.
  function voiced(env, dt, minPause) {
    minPause = minPause || 0.25;
    if (!env || env.length < 5) return null;
    const sorted = Array.from(env).sort((a, b) => a - b);
    const floor = sorted[Math.floor(sorted.length * 0.1)], peak = sorted[Math.floor(sorted.length * 0.95)];
    if (peak < 0.004 || peak < floor * 2.5) return { silent: true, start: 0, end: 0, speech: 0, pauses: [] };
    const th = floor + (peak - floor) * 0.12;
    const runs = [];                                   // [from, to) frames of voice
    for (let i = 0; i < env.length; i++) if (env[i] > th) { if (runs.length && i - runs[runs.length - 1][1] <= Math.round(0.12 / dt)) runs[runs.length - 1][1] = i + 1; else runs.push([i, i + 1]); }
    const kept = runs.filter(r => (r[1] - r[0]) * dt >= 0.06);
    if (!kept.length) return { silent: true, start: 0, end: 0, speech: 0, pauses: [] };
    const pauses = [];
    for (let i = 1; i < kept.length; i++) { const len = (kept[i][0] - kept[i - 1][1]) * dt; if (len >= minPause) pauses.push({ at: kept[i - 1][1] * dt, len }); }
    return { silent: false, start: kept[0][0] * dt, end: kept[kept.length - 1][1] * dt, speech: sum(kept, r => (r[1] - r[0]) * dt), pauses };
  }
  // With a time for every heard word: was there a gap where the text marks a pause?
  // times[k] = { start, end } for heard word k. Returns { kept, known, total }.
  function pausesAtMarks(parsed, score, times) {
    let kept = 0, known = 0, total = 0;
    parsed.words.forEach((w, i) => {
      if (!w.pause || i + 1 >= parsed.words.length) return;
      total++;
      const a = score.per[i].at, b = score.per[i + 1].at;
      if (a < 0 || b < 0 || !times[a] || !times[b] || b <= a) return;
      known++;
      if (times[b].start - times[a].end >= 0.18) kept++;
    });
    return { kept, known, total };
  }

  /* ---------------- progress: the saved object english.p ----------------
     One record per unit, the same shape as the other courses ({ s, d, r, v, n, l }), so the same sync rows fit.
       d.001      a day. The newest finished day carries n = the next day, so the daily reminder has something due.
       w.<word>   a word learnt; reviewed after 1, 3, 7, 14, 30 days.
       x.<item>   an item in the mistake bank; leaves after three right answers (gaps 1, 3, 7 days). m = times missed. */
  const BANK_GAPS = [1, 3, 7];
  const dayKey = n => `d.${String(n).padStart(3, '0')}`;
  const isDayDone = (P, n) => Boolean(P[dayKey(n)] && P[dayKey(n)].s);
  const currentDay = P => { for (let n = 1; n <= TOTAL_DAYS; n++) if (!isDayDone(P, n)) return n; return null; };
  function finishDay(P, day, today, extra) {
    for (const [u, st] of Object.entries(P)) if (u.startsWith('d.') && st && st.s && !st.r) { st.r = true; st.n = null; }
    const last = day.n >= TOTAL_DAYS;
    P[dayKey(day.n)] = Object.assign({ s: true, d: today, r: last, v: 0, n: last ? null : R.addDays(today, 1) }, extra || {});
    for (const w of day.words) if (!(P[`w.${w.id}`] && P[`w.${w.id}`].s)) P[`w.${w.id}`] = R.start({}, today);
    return P;
  }
  function bankAdd(P, id, today) {
    const st = P[`x.${id}`] || { d: today, m: 0 };
    P[`x.${id}`] = Object.assign(st, { s: true, r: false, v: 0, n: R.addDays(today, 1), m: (st.m || 0) + 1 });
  }
  function bankResult(P, id, ok, today) {
    const st = P[`x.${id}`]; if (!st || !st.s) return;
    R.review(st, ok, today, BANK_GAPS);
    if (!ok) st.m = (st.m || 0) + 1;
  }
  // "I think my answer is right": the item stops counting against the learner.
  function bankDrop(P, id) { const st = P[`x.${id}`]; if (st) { st.r = true; st.n = null; st.f = true; } }
  const wordResult = (P, id, ok, today) => { const st = P[`w.${id}`]; if (st && st.s) R.review(st, ok, today); };
  // The word bank (tables vocab_sets and vocab_words): lists of sets of words, apart from the day lessons. A set's page shows every word; a word
  // the learner starts is the unit w.<id>, the same as a lesson word, so it returns in the warm-up after 1, 3, 7, 14, 30 days.
  // Its two review items are made here from the entry itself: pick the meaning, then use the word.
  // The word classes a word may carry, and what each means in plain words (the page shows it on a tap).
  const POS = ['noun', 'verb', 'adjective', 'adverb', 'preposition', 'conjunction', 'phrase', 'phrasal verb'];
  const POS_HELP = {
    noun: 'A noun names a thing, a person, a place or an idea: bug, manager, office, delay.',
    verb: 'A verb is the action or state: fix, ship, know, is.',
    adjective: 'An adjective describes a noun: a critical bug, a clear answer.',
    adverb: 'An adverb says how, when or how much: quickly, already, very.',
    preposition: 'A preposition is a small word before a noun that shows place, time or link: in, on, at, by, with.',
    conjunction: 'A conjunction joins two words or two parts of a sentence: and, but, because, although.',
    phrase: 'A phrase is a group of words used together as one unit: by the way, as soon as possible.',
    'phrasal verb': 'A phrasal verb is a verb plus a small word, with its own meaning: set up, look into, roll back.',
    pronoun: 'A pronoun stands in place of a noun: I, you, it, they, this, someone.',
    number: 'A number word says how many, or which one in order: two, twenty, first.',
  };
  const BANK_LISTS = ['phrases', 'work', 'global', 'people', 'strong', 'life', 'reading', 'slang'];
  const bankSlug = w => w.toLowerCase().replace(/['’.,?!…()]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const escRe = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const gapRe = f => new RegExp(`(^|[^A-Za-z])(${escRe(f)})(?![A-Za-z])`, 'i');
  function checkBankSet(set) {
    const p = [], s = v => typeof v === 'string' && v.trim().length > 0, wc = t => t.trim().split(/\s+/).length;
    if (!s(set.id) || !/^[a-z0-9-]+$/.test(set.id)) p.push('set id: small letters, digits and -');
    if (!BANK_LISTS.includes(set.list)) p.push(`list must be one of ${BANK_LISTS.join(', ')}`);
    if (!s(set.name)) p.push('no name');
    if (set.why !== undefined && (!s(set.why) || wc(set.why) > 40)) p.push('why: at most 40 words');
    if (!Array.isArray(set.words) || set.words.length < 6 || set.words.length > 40) { p.push('a set holds 6 to 40 words'); return p; }
    const seenW = new Set(), seenM = new Set();
    set.words.forEach((w, i) => {
      const at = `${s(w.w) ? w.w : '#' + (i + 1)}:`;
      if (!s(w.w)) { p.push(`${at} no word`); return; }
      if (seenW.has(bankSlug(w.w))) p.push(`${at} twice in the set`); seenW.add(bankSlug(w.w));
      if (!POS.includes(w.pos)) p.push(`${at} pos must be one of: ${POS.join(', ')}`);
      if (!s(w.m) || wc(w.m) > 16) p.push(`${at} meaning: 1 to 16 words`);
      else { if (seenM.has(norm(w.m))) p.push(`${at} same meaning as another word of the set`); seenM.add(norm(w.m)); if (gapRe(w.w).test(w.m) && wc(w.w) === 1) p.push(`${at} the meaning uses the word itself`); }
      if (!Array.isArray(w.ex) || w.ex.length !== 2 || !w.ex.every(s)) { p.push(`${at} needs exactly 2 example sentences`); return; }
      w.ex.forEach((e, k) => { if (!/^["'A-Z0-9]/.test(e) || !/[.?!]["']?$/.test(e)) p.push(`${at} example ${k + 1} must be a full sentence`); if (wc(e) > 20) p.push(`${at} example ${k + 1} is longer than 20 words`); if (wc(e) < 4 && set.list !== 'phrases' && set.list !== 'slang') p.push(`${at} example ${k + 1} is shorter than 4 words`); });
      if (same(w.ex[0], w.ex[1])) p.push(`${at} the two examples are the same`);
      const f = w.f || w.w;
      if (set.list !== 'global') { if (!gapRe(f).test(w.ex[0])) p.push(`${at} example 1 must contain "${f}" (set f to the form used)`); if (norm(f).split(' ').length > 4 && wc(w.ex[0]) < 3) p.push(`${at} example 1 too short to practise`); }
      if (set.list === 'work' && !['Easy', 'Medium', 'Hard'].includes(w.lv)) p.push(`${at} lv must be Easy, Medium or Hard`);
      if (set.list === 'slang' && !['ok', 'casual', 'avoid'].includes(w.use)) p.push(`${at} use must be ok, casual or avoid`);
      if (set.list === 'global') { if (!s(w.say)) p.push(`${at} no "say" (the global form)`); if (!s(w.wrong) || same(w.wrong, w.ex[0])) p.push(`${at} "wrong" must be a sentence that differs from example 1`); }
      if (w.note !== undefined && (!s(w.note) || wc(w.note) > 24)) p.push(`${at} note: at most 24 words`);
      if (w.pr !== undefined && (!s(w.pr) || !/[A-Z]{2}/.test(w.pr) || w.pr.replace(/[^a-z]/gi, '').length < 2)) p.push(`${at} pr: syllables with -, the strong one in capitals, like de-VEL-op`);
    });
    return p;
  }
  // The two review items of a bank word. The wrong options of the first question are the word's own (`opts`: two or
  // three lines written for it) when it has them; otherwise two other words of its set, the ones most like it (the same
  // word class, then the nearest length), so that the right option is not the only one that fits the question.
  // A tile item also accepts the other right orders the word lists (`orders`, or sentences in `also`).
  function bankItems(set, w) {
    const k = set.words.indexOf(w), n = set.words.length, at = k % 3, f = w.f || w.w, glob = set.list === 'global';
    const val = x => (glob ? x.say : x.m), mine = val(w);
    const own = Array.isArray(w.opts) ? w.opts.filter(x => typeof x === 'string' && x.trim() && !same(x, mine)) : [];
    const near = set.words.map((x, j) => ({ x, d: (j - k + n) % n })).filter(o => o.d && val(o.x) && !same(val(o.x), mine))
      .sort((a, b) => (a.x.pos === w.pos ? 0 : 1) - (b.x.pos === w.pos ? 0 : 1) || Math.abs(val(a.x).length - mine.length) - Math.abs(val(b.x).length - mine.length) || a.d - b.d);
    const wrong = own.slice(0, 3); for (const o of near) { if (wrong.length >= 2) break; if (!wrong.some(x => same(x, val(o.x)))) wrong.push(val(o.x)); }
    const opts = wrong.slice(); opts.splice(Math.min(at, opts.length), 0, mine);
    if (glob) {
      return [{ t: 'choose', q: `Outside India, "${w.w}" may sound odd or be misread. What do you say instead?`, options: opts, answer: opts.indexOf(mine), why: w.m },
        { t: 'fix', wrong: w.wrong, answers: [w.ex[0]].concat(w.alt || []), why: `Say "${w.say}". ${w.m}` }];
    }
    const first = { t: 'choose', q: `What does "${w.w}" mean?`, options: opts, answer: opts.indexOf(mine), why: `"${w.w}": ${w.m}. ${w.ex[1]}` };
    const words = w.ex[0].replace(/[.?!,;:"]/g, ' ').split(/\s+/).filter(Boolean), sw = sortedWords(words.join(' '));
    const others = (w.orders || []).concat(w.also || []).filter(a => typeof a === 'string' && sortedWords(a) === sw && !same(a, w.ex[0]));
    const use = norm(f).split(' ').length > 2 && words.length >= 4 && words.length <= 12
      ? Object.assign({ t: 'order', tiles: words, answers: [w.ex[0]], why: `"${w.w}": ${w.m}.` }, others.length ? { also: others } : {})
      : { t: 'fill', q: `${w.ex[0].replace(gapRe(f), '$1___')} (${w.m})`, answers: [f].concat(w.also || []), why: `"${f}": ${w.m}.` };
    // A third question on the second example, so a review does not always bring the same sentence.
    const out = [first, use], form = [w.w, f].find(x => gapRe(x).test(w.ex[1])), long = w.ex[1].replace(/[.?!,;:"]/g, ' ').split(/\s+/).filter(Boolean);
    if (form && norm(form).split(' ').length <= 4) out.push({ t: 'fill', q: `${w.ex[1].replace(gapRe(form), '$1___')} (${w.m})`, answers: [form].concat(w.also || []), why: `"${form}": ${w.m}.` });
    else if (form && long.length >= 4 && long.length <= 12) out.push({ t: 'order', tiles: long, answers: [w.ex[1]], why: `"${w.w}": ${w.m}.` });
    return out;
  }
  /* A word the learner added (english.p unit my.<id>: { w, m, x, l list, t topic, at }). It gets the same reviews as a
     bank word: choose the meaning, type it from the meaning, and fill it in the learner's own sentence if it is there. */
  // A word with only a meaning and perhaps one sentence: the learner's own, or a plain row added in the database.
  function plainWord(id, r, extra) {
    const w = Object.assign({ id, w: r.w, m: r.m, ex: r.x ? [r.x] : [], pos: '' }, extra), all = Object.values(WORDS).filter(x => x.id !== id && x.m && x.list !== 'global' && !same(x.m, r.m));
    const wrong = shuffle(all, id).slice(0, 2).map(k => all[k].m), short = norm(r.w).split(' ').length <= 4;
    w.review = [{ t: 'choose', q: `What does "${r.w}" mean?`, options: [r.m].concat(wrong), answer: 0, why: `"${r.w}": ${r.m}` }];
    if (short) w.review.push({ t: 'fill', q: `Which word is this? ${r.m}: ___`, answers: [r.w], why: `"${r.w}": ${r.m}` });
    if (short && r.x && gapRe(r.w).test(r.x)) w.review.push({ t: 'fill', q: `${r.x.replace(gapRe(r.w), '$1___')} (${r.m})`, answers: [r.w], why: r.x });
    w.review.forEach((q, i) => { q.id = `w.${id}.r${i + 1}`; q.src = 'word'; INDEX[q.id] = q; });
    WORDS[id] = w;
  }
  function addMine(id, r) { if (!WORDS[id] || WORDS[id].mine) plainWord(id, r, { mine: true }); }
  const BANK = [];
  function addBank(sets) {
    for (const set of sets) {
      BANK.push(set);
      for (const w of set.words) {
        w.id = w.id || bankSlug(w.w); w.set = set.id; w.list = set.list;
        if (WORDS[w.id]) { w.lesson = WORDS[w.id].day; continue; }      // taught in a day lesson: that entry is the one reviewed
        w.bank = true; w.review = bankItems(set, w);
        WORDS[w.id] = w;
        w.review.forEach((r, i) => { r.id = `w.${w.id}.r${i + 1}`; r.src = 'word'; INDEX[r.id] = r; });
      }
    }
  }
  // The vocabulary as the database sends it (GET /api/vocab): { version, sets, words }. Called again when a newer one arrives.
  // Returns the lists of the Words page. A row that is not complete enough for its set gets plain questions, so a word typed
  // straight into the database can never stop the page.
  const SHELVES = [['words', 'Words', 'word'], ['phrases', 'Phrases', 'phrase']];
  function setVocab(d) {
    for (const [id, w] of Object.entries(WORDS)) if (w.bank) { w.review.forEach(r => { delete INDEX[r.id]; }); delete WORDS[id]; }
    BANK.length = 0;
    const words = d.words.filter(w => w && w.id && w.w && w.m).map(w => Object.assign({}, w, { ex: (Array.isArray(w.ex) ? w.ex : []).filter(x => typeof x === 'string') }));
    const sets = d.sets.map(s => Object.assign({}, s, { words: [] })), by = new Map(sets.map(s => [s.id, s]));
    const whole = w => by.has(w.set) && w.pos && w.ex.length >= 2 && (by.get(w.set).list !== 'global' || (w.say && w.wrong));
    words.forEach(w => { if (whole(w)) by.get(w.set).words.push(w); });
    addBank(sets.filter(s => s.words.length));
    words.forEach(w => { if (!WORDS[w.id]) plainWord(w.id, { w: w.w, m: w.m, x: w.ex[0] }, { bank: true }); });
    return SHELVES.map(([id, name, one]) => {
      const mine = words.filter(w => w.shelf === id).sort((a, b) => (a.rank || 1e9) - (b.rank || 1e9)), topics = [...new Set(mine.map(w => w.topic || 'Other'))];
      return { id, name, one, topics, items: mine.map(w => ({ id: w.id, topic: topics.indexOf(w.topic || 'Other'), level: w.level || 2, w })) };
    });
  }
  // The animation of a handbook topic: the sentence builder (kind 'frames') or the time line (kind 'time').
  const ROLES = ['who', 'verb', 'small', 'ask', 'what', 'neg', 'when'];
  function checkAnim(a) {
    const p = [], s = v => typeof v === 'string' && v.trim().length > 0, wc = t => t.trim().split(/\s+/).length;
    if (!a || !['frames', 'time'].includes(a.kind)) return ['anim kind must be frames or time'];
    if (!Array.isArray(a.frames) || a.frames.length < 2 || a.frames.length > 5) return ['anim: 2 to 5 frames'];
    if (a.kind === 'frames' && (!a.labels || Object.keys(a.labels).some(k => !ROLES.includes(k) || !s(a.labels[k])))) p.push(`anim labels: roles are ${ROLES.join(', ')}`);
    a.frames.forEach((f, i) => {
      const at = `anim frame ${i + 1}:`;
      if (!s(f.tab) || f.tab.length > 12) p.push(`${at} tab of 12 letters at most`);
      if (!s(f.say) || wc(f.say) > 14) p.push(`${at} say: a sentence of 14 words at most`);
      if (!s(f.note) || wc(f.note) > 26) p.push(`${at} note of 26 words at most`);
      if (a.kind === 'frames') {
        if (!Array.isArray(f.blocks) || f.blocks.length < 2 || f.blocks.length > 6) { p.push(`${at} 2 to 6 blocks`); return; }
        const seen = new Set();
        f.blocks.forEach(b => { if (!Array.isArray(b) || !a.labels || !a.labels[b[0]] || !s(b[1])) p.push(`${at} a block is [role, text] with a labelled role`); else { if (seen.has(b[0])) p.push(`${at} role ${b[0]} twice`); seen.add(b[0]); } });
        if (f.blocks.every(b => Array.isArray(b) && s(b[1])) && !same(f.blocks.map(b => b[1]).join(' '), f.say)) p.push(`${at} the blocks must spell the sentence in "say"`);
        if (f.end !== undefined && !['.', '?', '!'].includes(f.end)) p.push(`${at} end is . ? or !`);
      } else {
        if (!Array.isArray(f.marks) || !f.marks.length || f.marks.length > 4) { p.push(`${at} 1 to 4 marks`); return; }
        const pos = v => Number.isInteger(v) && v >= -4 && v <= 4;
        f.marks.forEach(m => {
          if (m.k === 'point') { if (!pos(m.at)) p.push(`${at} point needs at from -4 to 4`); }
          else if (['span', 'link', 'many'].includes(m.k)) { if (!pos(m.from) || !pos(m.to) || m.from >= m.to) p.push(`${at} ${m.k} needs from < to, each from -4 to 4`); }
          else p.push(`${at} mark k is point, span, link or many`);
          if (m.label !== undefined && (!s(m.label) || m.label.length > 22)) p.push(`${at} label of 22 letters at most`);
        });
        if (f.marks.filter(m => m.label).length > 2) p.push(`${at} at most 2 labels`);
      }
    });
    return p;
  }
  // Reference lists (js/lists.js): tables to look things up and to learn by heart, such as the verb forms.
  // list = { id, name, about, how, cols: [..], groups: [{ name, note?, rows: [[..]] }], quiz?: { show, ask, q } }
  // quiz: the cell `show` is shown in the question text q ("{0}" stands for it) and the cell `ask` is the typed answer ("a / b" = either).
  function checkList(l) {
    const p = [], s = v => typeof v === 'string' && v.trim().length > 0, wc = t => t.trim().split(/\s+/).length;
    if (!s(l.id) || !/^[a-z0-9-]+$/.test(l.id)) p.push('id: small letters, digits and -');
    if (!s(l.name) || !s(l.about) || !s(l.how)) p.push('needs name, about (why it matters) and how (how to learn it)');
    else if (wc(l.about) > 45 || wc(l.how) > 45) p.push('about and how: 45 words at most each');
    if (!Array.isArray(l.cols) || l.cols.length < 2 || l.cols.length > 4 || !l.cols.every(s)) { p.push('cols: 2 to 4 column titles'); return p; }
    if (!Array.isArray(l.groups) || !l.groups.length) { p.push('no groups'); return p; }
    const seen = new Set(); let n = 0;
    l.groups.forEach(g => {
      if (!s(g.name)) p.push('a group has no name');
      if (g.note !== undefined && (!s(g.note) || wc(g.note) > 40)) p.push(`${g.name}: note of 40 words at most`);
      if (!Array.isArray(g.rows) || g.rows.length < 2) { p.push(`${g.name}: needs 2 or more rows`); return; }
      g.rows.forEach(r => {
        n++;
        if (!Array.isArray(r) || r.length !== l.cols.length || !r.every(s)) { p.push(`${g.name}: row "${r && r[0]}" must have ${l.cols.length} text cells`); return; }
        if (seen.has(norm(r[0]) + '|' + norm(r[1]))) p.push(`${g.name}: row "${r[0]}" is there twice`); seen.add(norm(r[0]) + '|' + norm(r[1]));
        if (r.some(c => c.length > 110)) p.push(`${g.name}: row "${r[0]}" has a cell longer than 110 letters`);
      });
    });
    if (n < 12) p.push('a list needs 12 or more rows');
    if (l.quiz) { const q = l.quiz; if (!Number.isInteger(q.show) || !Number.isInteger(q.ask) || q.show === q.ask || q.show >= l.cols.length || q.ask >= l.cols.length || !s(q.q) || !q.q.includes('{0}')) p.push('quiz: { show, ask, q with {0} }');
      const col = v => v === undefined || (Number.isInteger(v) && v >= 0 && v < l.cols.length);
      if (!col(q.gap) || !col(q.with) || (q.with !== undefined && (!s(q.q2) || !q.q2.includes('{0}')))) p.push('quiz: gap and with are column numbers; with needs q2 with {0}'); }
    return p;
  }
  const listRows = l => l.groups.flatMap(g => g.rows);
  // quiz.with + q2: two cells in one answer ("went gone"). quiz.gap: the cell that holds an example; the asked word is
  // taken out of it and the sentence follows the question, when the word stands in it exactly once.
  function listItem(l, row) {
    const q = l.quiz, alts = c => row[c].split(' / ').map(x => x.replace(/\(.*?\)/g, '').trim()).filter(Boolean);
    let answers = alts(q.ask), text = `${q.q.replace('{0}', row[q.show])} ___`;
    if (Number.isInteger(q.with) && q.q2) {
      answers = alts(q.with).flatMap(a => answers.map(b => `${a} ${b}`));
      text = `${q.q2.replace('{0}', row[q.show])} ___`;
    } else if (Number.isInteger(q.gap) && row[q.gap]) {
      const ex = row[q.gap], re = a => new RegExp(`(^|[^A-Za-z'])${escRe(a)}(?![A-Za-z'])`, 'gi');
      const hits = answers.filter(a => re(a).test(ex)), longest = hits.sort((a, b) => b.length - a.length)[0];
      if (longest && ex.match(re(longest)).length === 1 && hits.every(a => longest.toLowerCase().includes(a.toLowerCase()))) text = `${q.q.replace('{0}', row[q.show])} ${ex.replace(re(longest), '$1___')}`;
    }
    return { t: 'fill', q: text, answers, why: row.join(' · ') };
  }
  // Read-aloud passages (js/passages.js): long paragraphs for the Read tab, apart from the day stories.
  // passage = { id, title, focus, tip, text: [paragraphs], hard: [{ w, pr }] }
  function checkPassage(x) {
    const p = [], s = v => typeof v === 'string' && v.trim().length > 0, wc = t => t.trim().split(/\s+/).length;
    if (!s(x.id) || !/^[a-z0-9-]+$/.test(x.id)) p.push('id: small letters, digits and -');
    if (!s(x.title) || wc(x.title) > 9) p.push('title: 1 to 9 words');
    if (!s(x.focus) || wc(x.focus) > 30) p.push('focus: what this passage trains and why, 30 words at most');
    if (!s(x.tip) || wc(x.tip) > 30) p.push('tip: how to read it, 30 words at most');
    if (!Array.isArray(x.text) || x.text.length < 2 || x.text.length > 5 || !x.text.every(s)) { p.push('text: 2 to 5 paragraphs'); return p; }
    const all = x.text.join(' '), n = wc(all);
    if (n < 150 || n > 280) p.push(`text has ${n} words: 150 to 280`);
    all.split(/(?<=[.?!])\s+/).forEach(t => { if (wc(t) > 30) p.push(`a sentence of more than 30 words: "${t.slice(0, 50)}..."`); });
    if (!Array.isArray(x.hard) || x.hard.length < 4 || x.hard.length > 8) p.push('hard: 4 to 8 words to say with care');
    else x.hard.forEach(h => { if (!s(h.w) || !s(h.pr) || !/[A-Z]{2}/.test(h.pr)) p.push(`hard word "${h.w}": needs pr with the strong part in capitals`); else if (!gapRe(h.w).test(all)) p.push(`hard word "${h.w}" is not in the text`); });
    return p;
  }
  // Books (js/books.js): Sounds, Speaking, Writing. A book has parts, a part has units, one unit a day.
  // unit = { id, title, why, goal, blocks: [...], practice: [items], task: { kind, ask, secs | min, checklist[3], model } }
  // Progress is saved as b.<unit id> (k: [best score, of]); a practice item is bk.<unit id>.NN by position.
  const BOOK_IDS = ['sounds', 'speaking', 'writing'];
  const BLOCK_KINDS = ['p', 'tip', 'say', 'pairs', 'fix', 'talk', 'frame', 'steps', 'mouth', 'mail', 'words'];
  const MOUTH_IDS = ['rest', 'v', 'w', 'th', 's', 't', 'p', 'sh', 'ee', 'ih', 'e', 'a', 'ah', 'o', 'oo', 'uh', 'r', 'l'];
  function checkUnit(u) {
    const p = [], s = v => typeof v === 'string' && v.trim().length > 0, wc = t => String(t).trim().split(/\s+/).length;
    const arr = (v, lo, hi) => Array.isArray(v) && v.length >= lo && v.length <= hi;
    const long = (t, n, what) => { if (!s(t)) { p.push(`${what}: missing`); return; } if (wc(t) > n) p.push(`${what}: ${wc(t)} words, at most ${n}`); };
    const sent = (t, what) => String(t).split(/(?<=[.?!])\s+/).forEach(x => { if (wc(x) > 30) p.push(`${what}: a sentence of more than 30 words ("${x.slice(0, 40)}...")`); });
    if (!/^[a-z][a-z0-9-]{2,40}$/.test(u.id || '')) p.push('bad id');
    long(u.title, 9, 'title'); long(u.why, 45, 'why'); long(u.goal, 25, 'goal'); if (s(u.why)) sent(u.why, 'why');
    if (!arr(u.blocks, 4, 10)) { p.push('blocks: 4 to 10'); return p; }
    if (new Set(u.blocks.map(b => b.t)).size < 3) p.push('use at least 3 different kinds of block');
    u.blocks.forEach((b, i) => {
      const at = `block ${i + 1} (${b.t})`;
      if (!BLOCK_KINDS.includes(b.t)) { p.push(`${at}: unknown kind`); return; }
      if (b.title !== undefined) long(b.title, 9, `${at} title`);
      if (b.t === 'p') { long(b.text, 70, at); sent(b.text || '', at); }
      if (b.t === 'tip') { long(b.text, 45, at); sent(b.text || '', at); }
      if (b.t === 'say') { if (!arr(b.lines, 2, 8) || !b.lines.every(s)) p.push(`${at}: 2 to 8 lines`); else b.lines.forEach(x => { if (wc(x) > 28) p.push(`${at}: a line of more than 28 words`); if (/\*\s|\|\S|\S\|/.test(x)) p.push(`${at}: a "*" must touch its word and a "|" must stand alone`); }); }
      if (b.t === 'pairs') { if (!s(b.a) || !s(b.b)) p.push(`${at}: needs the two labels a and b`); if (!arr(b.rows, 4, 10) || !b.rows.every(r => arr(r, 2, 2) && r.every(s) && !same(r[0], r[1]))) p.push(`${at}: 4 to 10 rows of two different words`); }
      if (b.t === 'fix') { if (!arr(b.rows, 2, 6) || !b.rows.every(r => arr(r, 3, 3) && r.every(s) && !same(r[0], r[1]))) p.push(`${at}: 2 to 6 rows of [weak or wrong, better, why]`); else b.rows.forEach(r => long(r[2], 28, `${at} why`)); }
      if (b.t === 'talk') { if (!arr(b.lines, 4, 14) || !b.lines.every(r => arr(r, 2, 2) && r.every(s))) p.push(`${at}: 4 to 14 lines of [who, text]`); else { if (new Set(b.lines.map(r => r[0])).size < 2) p.push(`${at}: needs two speakers`); b.lines.forEach(r => { if (wc(r[1]) > 40) p.push(`${at}: a turn of more than 40 words`); }); } }
      if (b.t === 'frame') { if (!arr(b.rows, 2, 6) || !b.rows.every(r => arr(r, 2, 2) && r.every(s) && r[0].includes('___') && !r[1].includes('___'))) p.push(`${at}: 2 to 6 rows of [a frame with ___, the same line filled in]`); }
      if (b.t === 'steps') { if (!arr(b.items, 2, 7) || !b.items.every(s)) p.push(`${at}: 2 to 7 steps`); else b.items.forEach(x => long(x, 32, `${at} step`)); }
      if (b.t === 'mouth') { if (!MOUTH_IDS.includes(b.id)) p.push(`${at}: id must be one of ${MOUTH_IDS.join(', ')}`); long(b.text, 45, at); }
      if (b.t === 'mail') {
        if (!['email', 'chat'].includes(b.kind)) p.push(`${at}: kind must be email or chat`);
        if (b.kind === 'email' && !s(b.subject)) p.push(`${at}: an email needs a subject`);
        if (b.tone !== undefined && !['weak', 'strong'].includes(b.tone)) p.push(`${at}: tone must be weak or strong`);
        if (!arr(b.lines, 1, 14) || !b.lines.every(s)) p.push(`${at}: 1 to 14 lines`); else if (wc(b.lines.join(' ')) > 180) p.push(`${at}: more than 180 words`);
        if (b.notes !== undefined && (!arr(b.notes, 1, 4) || !b.notes.every(s))) p.push(`${at}: notes: 1 to 4`); else (b.notes || []).forEach(x => long(x, 30, `${at} note`));
      }
      if (b.t === 'words') { if (!arr(b.rows, 3, 12) || !b.rows.every(r => arr(r, 2, 3) && r.every(s))) p.push(`${at}: 3 to 12 rows of [word, how to say it, note?]`); else b.rows.forEach(r => { if (!/[A-Z]{2}/.test(r[1]) && wc(r[0]) === 1 && r[0].length > 4) p.push(`${at}: "${r[0]}": write the strong part in capitals`); if (r[2]) long(r[2], 20, `${at} note`); }); }
    });
    if (!arr(u.practice, 6, 10)) p.push('practice: 6 to 10 items');
    else {
      if (new Set(u.practice.map(x => x.t)).size < 3) p.push('practice: at least 3 different types');
      u.practice.forEach((it, i) => { if (!['choose', 'fill', 'fix', 'order', 'place', 'hear', 'stress', 'dictate'].includes(it.t)) p.push(`practice ${i + 1}: type ${it.t} is not allowed here`); else validate(it).forEach(m => p.push(`practice ${i + 1}: ${m}`)); if (it.why) { long(it.why, 40, `practice ${i + 1} why`); } });
      const seen = new Set(); u.practice.forEach((it, i) => { const k = norm(it.q || it.wrong || it.say || it.w || (it.tiles || it.words || []).join(' ')); if (seen.has(k)) p.push(`practice ${i + 1}: the same question twice`); seen.add(k); });
    }
    const t = u.task;
    if (!t || !['speak', 'write'].includes(t.kind)) p.push('task: kind must be speak or write');
    else {
      long(t.ask, 60, 'task ask'); if (!s(t.model)) p.push('task: no model answer'); else if (wc(t.model) > 190) p.push('task model: more than 190 words');
      if (!arr(t.checklist, 3, 3) || !t.checklist.every(s)) p.push('task: a checklist of exactly 3 things'); else t.checklist.forEach(x => long(x, 18, 'task checklist line'));
      if (t.kind === 'speak' && !(Number.isInteger(t.secs) && t.secs >= 15 && t.secs <= 150)) p.push('task: secs 15 to 150');
      if (t.kind === 'write' && !(Number.isInteger(t.min) && t.min >= 1 && t.min <= 12)) p.push('task: min (sentences) 1 to 12');
    }
    const all = JSON.stringify(u);
    if (/[ऀ-ॿ]/.test(all)) p.push('contains Devanagari');
    if (/—/.test(all)) p.push('contains an em dash: use a colon or a full stop');
    return p;
  }
  const unitItems = u => (u.practice || []).map((it, i) => Object.assign({}, it, { id: `bk.${u.id}.${String(i + 1).padStart(2, '0')}`, src: 'book' }));
  // The warm-up: missed items first, then words due, oldest first. `has(id)` says whether the item's content is loaded.
  function warmup(P, today, has, max) {
    max = max || 12;
    const due = Object.entries(P).filter(([, st]) => R.isDue(st, today)).sort((a, b) => a[1].n.localeCompare(b[1].n) || a[0].localeCompare(b[0]));
    const bank = due.filter(([u]) => u.startsWith('x.')).map(([u]) => ({ id: u.slice(2), kind: 'bank' })).filter(x => has(x.id));
    const words = due.filter(([u]) => u.startsWith('w.')).map(([u, st]) => {
      const w = WORDS[u.slice(2)]; if (!w) return null;
      return { id: `w.${w.id}.r${((st.v || 0) % w.review.length) + 1}`, kind: 'word', word: w.id };
    }).filter(Boolean);
    const nb = Math.min(bank.length, max - Math.min(words.length, 5));      // words keep up to 5 places
    return bank.slice(0, nb).concat(words.slice(0, max - nb));
  }
  function counts(P, today) {
    const c = { days: 0, words: 0, mastered: 0, bank: 0, cleared: 0, due: 0 };
    for (const [u, st] of Object.entries(P)) {
      if (!st || !st.s) continue;
      if (u.startsWith('d.')) c.days++;
      else if (u.startsWith('w.')) { c.words++; if (st.r) c.mastered++; if (R.isDue(st, today)) c.due++; }
      else if (u.startsWith('x.')) { if (st.f) continue; if (st.r) c.cleared++; else c.bank++; if (R.isDue(st, today)) c.due++; }   // f: flagged as "my answer is right"
    }
    return c;
  }
  function streak(log, today) {
    const s = new Set(((log && log.hist) || []).map(e => e.d).filter(Boolean));
    let d = today, n = 0;
    if (!s.has(d)) d = R.addDays(d, -1);
    while (s.has(d)) { n++; d = R.addDays(d, -1); }
    return n;
  }

  /* ---------------- talk partner ----------------
     Once a week the learner talks with ChatGPT or Claude in voice mode. This writes the prompt to paste there,
     and reads the report that comes back. The report format is fixed here, in the prompt, and in parseReport. */
  const TYPES = ['article', 'verb form', 'tense', 'word order', 'preposition', 'plural', 'word choice', 'missing word', 'other'];
  function partnerPrompt(talk) {
    return [
      'You are my English speaking partner. Please follow these rules exactly.',
      '',
      'About me: I am a software developer in India. I am learning to speak clear, correct English for work and for interviews.',
      '',
      `Today's talk: ${talk.topic}`,
      talk.focus && talk.focus.length ? `This week I practised: ${talk.focus.join('; ')}. Ask questions that make me use these.` : '',
      '',
      'How to talk with me:',
      '1. Speak only English. Use short, clear sentences at a normal, friendly pace.',
      '2. Ask me ONE question at a time, then wait. Let me do most of the talking.',
      '3. Do NOT correct me during the talk. If you cannot understand me, ask me to say it again, as a real colleague would.',
      '4. Ask follow-up questions about what I said. Make me explain, give reasons and give examples.',
      '5. Keep going for about 10 minutes, or until I say "report".',
      '6. You hear me through speech recognition. If a word in my sentence makes no sense, I probably said it unclearly: put it under UNCLEAR WORDS, not under MISTAKES.',
      '',
      `Start now: greet me in one sentence, then ask: "${talk.opener}"`,
      '',
      'When I say "report", stop the talk and write the report below. Use exactly these headings and labels, as plain text with no other formatting. Quote my real sentences and do not invent mistakes. List at most 12 mistakes, the most important first. If something has no entries, write "none".',
      '',
      '=== EAGLEHUNT REPORT ===',
      `Talk: ${talk.id}`,
      'Minutes: <how long we talked>',
      'Easy to understand: <1-5>/5',
      'Grammar: <1-5>/5',
      'Words: <1-5>/5',
      'Flow: <1-5>/5',
      '',
      'MISTAKES',
      '1. Said: <my exact sentence>',
      '   Better: <the corrected sentence, changing as little as possible>',
      `   Type: <one of: ${TYPES.join(', ')}>`,
      '',
      'UNCLEAR WORDS',
      '- <the word you think I meant> (heard "<what it sounded like>")',
      '',
      'GOOD',
      '- <one thing I did well, with my sentence as the example>',
      '',
      'NEXT',
      '- <the one thing I should practise first>',
      '=== END ===',
    ].filter((l, i, all) => !(l === '' && all[i - 1] === '')).join('\n');
  }
  // Reads a pasted report. Assistants add bold, bullets and curly quotes; all of that is ignored.
  function parseReport(raw) {
    const text = String(raw || '').replace(/\r/g, '').replace(/[*_`#>]/g, '').replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
    const out = { ok: false, talk: null, minutes: null, scores: {}, mistakes: [], unclear: [], good: '', next: '', marked: /EAGLEHUNT REPORT/i.test(text) };
    const bare = s => s.replace(/^[\s\-•\d.)]+/, '').trim(), unquote = s => s.trim().replace(/^"+|"+$/g, '').trim();
    const none = s => /^(none|n\/a|nil|-+|no (mistakes|unclear words))\.?$/i.test(s.trim());
    const score = v => { const m = String(v).match(/([1-5])(\.\d)?\s*(\/|out of)?/); return m ? Number(m[1]) : null; };
    let section = 'head', cur = null;
    for (let line of text.split('\n')) {
      line = line.trim(); if (!line) continue;
      const head = line.toUpperCase().replace(/[^A-Z ]/g, ' ').replace(/\s+/g, ' ').trim();
      if (head === 'MISTAKES') { section = 'mistakes'; continue; }
      if (head === 'UNCLEAR WORDS') { section = 'unclear'; continue; }
      if (head === 'GOOD') { section = 'good'; continue; }
      if (head === 'NEXT') { section = 'next'; continue; }
      if (head === 'END' || head === 'EAGLEHUNT REPORT') { if (head === 'END') section = 'end'; continue; }
      const kv = bare(line).match(/^([A-Za-z ]{2,24}?)\s*:\s*(.*)$/), k = kv && kv[1].toLowerCase().trim(), v = kv ? kv[2].trim() : '';
      if (section === 'head' && kv) {
        if (k === 'talk' || k === 'week') out.talk = v.toLowerCase().replace(/[^a-z0-9]/g, '') || null;
        else if (k === 'minutes') { const m = v.match(/\d+/); out.minutes = m ? Number(m[0]) : null; }
        else if (k === 'easy to understand') out.scores.clear = score(v);
        else if (k === 'grammar') out.scores.grammar = score(v);
        else if (k === 'words') out.scores.words = score(v);
        else if (k === 'flow') out.scores.flow = score(v);
      } else if (section === 'mistakes' && kv && k === 'said') { cur = { said: unquote(v), better: '', type: 'other' }; if (cur.said && !none(cur.said)) out.mistakes.push(cur); }
      else if (section === 'mistakes' && kv && k === 'better' && cur) cur.better = unquote(v);
      else if (section === 'mistakes' && kv && k === 'type' && cur) { const t = v.toLowerCase().replace(/[^a-z ]/g, '').trim(); cur.type = TYPES.includes(t) ? t : 'other'; }
      else if (section === 'unclear') {
        const b = bare(line); if (none(b)) continue;
        const m = b.match(/^"?([^("]+?)"?\s*(?:\(\s*(?:heard|sounded like)\s*:?\s*"?([^")]*)"?\s*\))?\s*$/i);
        if (m && m[1].trim() && m[1].trim().split(/\s+/).length <= 4) out.unclear.push({ w: m[1].trim(), heard: (m[2] || '').trim() || null });
      } else if (section === 'good' || section === 'next') { const b = bare(line); if (!none(b)) out[section] = (out[section] ? out[section] + ' ' : '') + b; }
    }
    out.mistakes = out.mistakes.filter(m => m.said && m.better && !same(m.said, m.better)).slice(0, 20);
    out.scores = Object.fromEntries(Object.entries(out.scores).filter(([, v]) => v));
    out.ok = out.mistakes.length > 0 || Object.keys(out.scores).length >= 2;
    return out;
  }
  // A mistake from a report becomes a "say it better" card in the mistake bank.
  const reportItem = (talkId, i, m) => ({ t: 'recall', id: `r.${talkId}.m${String(i + 1).padStart(2, '0')}`, src: 'report', said: m.said, better: m.better, kind: m.type });

  return {
    TOTAL_DAYS, SECONDS, TYPES, BANK_GAPS, review: R,
    norm, same, esc, cap, parseStory,
    check, answerText, orderText, placeText, accepted, validate, shuffle, clauseSwaps, orderSwaps, wordTiles, POS, POS_HELP, itemSecs, checkLine, checkStep, stepBefore, avoidHit, avoidFails, patternDays, knownDays,
    WEEKS, DAYS, WORDS, INDEX, dayId, addWeek, addItems, addBank, BANK, BANK_LISTS, bankSlug, checkBankSet, bankItems, addMine, setVocab, checkAnim, checkList, listRows, listItem, checkPassage, BOOK_IDS, BLOCK_KINDS, MOUTH_IDS, checkUnit, unitItems, checkItems, checkKey, topicKey, checkTopic, GR_LEVELS, GR_STAGES, GR_RUN, grLevel, grPath, grItemId, grAnswers, grAnswer, grRun, grStatus, grSteps, grStepDone, grProbes, grGuessable, termParts, sayable, grFind, checkWriting, dayTime, day: n => DAYS[n] || null, item: id => INDEX[id] || null, word: id => WORDS[id] || null,
    align, scoreReading, pace, voiced, pausesAtMarks,
    dayKey, isDayDone, currentDay, finishDay, bankAdd, bankResult, bankDrop, wordResult, warmup, counts, streak,
    partnerPrompt, parseReport, reportItem,
  };
});
