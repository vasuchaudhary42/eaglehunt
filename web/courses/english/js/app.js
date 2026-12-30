// English course page: the views and the daily session. Browser only; the rules live in engine.js.
//   saved on this device and synced (registry.js): english.p (days, words, mistake bank), english.notes
//   (My lines "l.", talk reports "r.", flags "f."), english.log (days, readings, talks), english.ans (every answer)
//   saved on this device only: english.cur (the session in progress), english.set (voice), english.own (own text)
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = EN.esc, R = EN.review, A = EN.audio, PLAN = EN.plan, today = R.today;
  const view = $('view'), phone = matchMedia('(pointer: coarse)').matches;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full or private mode */ } if (self.EH && EH.sync) EH.sync.touched(k); },
  };
  let P, NOTES, LOG, ANS;
  const loadSaved = () => {
    P = store.get('english.p', {}); NOTES = store.get('english.notes', {});
    LOG = store.get('english.log', null); if (!LOG || !Array.isArray(LOG.hist)) LOG = { hist: [] };
    ANS = store.get('english.ans', null); if (!ANS || !Array.isArray(ANS.hist)) ANS = { hist: [] };
  };
  loadSaved();
  const saveP = () => store.set('english.p', P);
  const logIt = e => { LOG.hist.push(Object.assign({}, e, { d: today(), t: Date.now() })); LOG.hist = LOG.hist.slice(-2000); store.set('english.log', LOG); };
  const answered = (it, ok, src) => { ANS.hist.push({ id: it.id, k: it.t, ok, src, d: today(), t: Date.now() }); ANS.hist = ANS.hist.slice(-3000); store.set('english.ans', ANS); };
  const setNote = (unit, body) => { if (body && String(body).trim()) NOTES[unit] = { b: String(body) }; else delete NOTES[unit]; store.set('english.notes', NOTES); };
  const noteOf = unit => (NOTES[unit] && NOTES[unit].b) || '';
  const fmtDay = d => new Date(`${d}T12:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  // Talk reports are kept as pasted; a mistake in one is an item with the id r.<talk>.mNN.
  const parsed = {};
  const reportOf = id => { const raw = noteOf('r.' + id); if (!raw) return null; if (!parsed[id] || parsed[id].raw !== raw) parsed[id] = Object.assign(EN.parseReport(raw), { raw }); return parsed[id]; };
  const getItem = id => {
    const it = EN.item(id); if (it) return it;
    const m = /^r\.([a-z0-9]+)\.m(\d\d)$/.exec(id), rep = m && reportOf(m[1]), mk = rep && rep.mistakes[Number(m[2]) - 1];
    return mk ? EN.reportItem(m[1], Number(m[2]) - 1, mk) : null;
  };

  const svg = (d, fill) => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" ${fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'}>${d}</svg>`;
  const ICON = {
    play: svg('<path d="M7 5v14l11-7z"/>', true), stop: svg('<rect x="6" y="6" width="12" height="12" rx="2"/>', true),
    mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    home: svg('<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>'), gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'), path: svg('<path d="M5 19c4 0 2-14 7-14s3 14 7 14"/>'),
    words: svg('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 10h8M8 14h5"/>'),
    grammar: svg('<path d="M4 7h7v7H4zM13 10h7v7h-7z"/><path d="M11 10.5h2"/>'), write: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>'), progress: svg('<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>'),
  };

  /* ---------------- painting and actions ---------------- */
  // A view paints itself and names its actions; a button with data-a="name" runs ACT.name (or the running item's).
  let ACT = {}, RUN = null, alive = 0;
  function leave() { alive++; tipClose(); A.stop(); A.stopPlay(); if (A.recording()) A.recCancel(); A.mirrorOff(); RUN = null; }
  function paint(html, acts, mode) { leave(); document.body.dataset.mode = mode || ''; view.innerHTML = html; ACT = acts || {}; view.classList.remove('in'); void view.offsetWidth; view.classList.add('in'); wake(); }
  const find = name => ACT[name] || (RUN && RUN.act[name]);
  document.addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (!t || t.disabled) return; const f = find(t.dataset.a); if (f) { e.preventDefault(); f(t, e); } });
  document.addEventListener('keydown', e => { if (e.key !== 'Enter' || e.shiftKey) return; const t = e.target.closest('[data-enter]'); if (!t) return; const f = find(t.dataset.enter); if (f) { e.preventDefault(); f(t, e); } });
  const copy = async (text, btn, done) => {
    try { await navigator.clipboard.writeText(text); btn.textContent = done; }
    catch (e) { const ta = btn.parentElement.querySelector('textarea'); if (ta) { ta.focus(); ta.select(); } btn.textContent = 'Select all, then copy'; }
  };

  // A small signal on every answer: a soft sound and, on a phone, a short buzz for a wrong one. Both can be turned
  // off in Settings; the picture part is CSS and stops under reduced motion.
  const cue = ok => { A.cue(ok); const s = A.settings(); if (!ok && s.haptic !== false && navigator.vibrate) { try { navigator.vibrate([18, 50, 18]); } catch (e) { /* not allowed here */ } } };

  /* ---------------- one exercise item after another ---------------- */
  const NOFIX = 'autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"';   // the keyboard must not correct the learner's English
  const TYPED = ['fill', 'dictate', 'fix', 'order', 'place', 'match', 'upgrade'];
  // o: { label, src, again (wrong ones once more at the end), bare, endLabel, onItem(it, ok), onFlag(it), onEnd({ right, total }),
  //      quick (no right or wrong shown), skip (an "I don't know" button), more() (questions that join at the end of the
  //      first round, asked once), rich(text) (html for a "why"), onDraw({ i, n, round, done, it }) (in place of the session bar) }
  function Runner(host, items, o) {
    let queue = items.slice(), i = 0, round = 1, right = 0, st = null, total = items.length;
    const redo = [], mine = alive;
    const qHtml = q => esc(q).replace('___', '<span class="gapline"></span>');
    const mark = k => (!st.done ? '' : k === st.it.answer ? ' right' : k === st.a ? ' wrong' : '');
    const dis = () => (st.done ? ' disabled' : '');
    // Word tiles in place of typing (a fix or an upgrade whose answer is one short sentence). On by default on a phone.
    const tilesOn = () => { const v = A.settings().tiles; return v === undefined ? phone : Boolean(v); };
    const swLink = () => (st.wt && !st.done ? `<button type="button" class="link sw" data-a="mode">${st.tm ? 'Type it instead' : 'Tap the words instead'}</button>` : '');
    const tileBox = (tiles, end, whole) => {
      const used = new Set(st.built);
      return `<div class="built" aria-label="Your sentence">${st.built.length ? '' : '<span class="kick ph">Tap the words below in order</span>'}${st.built.map((k, at) => `<button type="button" class="tile" data-a="untile" data-i="${at}"${dis()}>${esc(at === 0 ? EN.cap(tiles[k]) : tiles[k])}</button>`).join('')}${st.built.length && (!whole || st.built.length === tiles.length) ? `<b>${esc(end || '.')}</b>` : ''}</div>
            <div class="pool">${st.order.filter(k => !used.has(k)).map(k => `<button type="button" class="tile" data-a="tile" data-i="${k}"${dis()}>${esc(tiles[k])}</button>`).join('')}</div>`;
    };
    const builtText = () => EN.cap(st.built.map(k => st.wt.tiles[k]).join(' ')) + st.wt.end;
    const selfBtns = () => `<div class="two"><button type="button" class="btn ghost" data-a="self" data-ok="0">Not yet</button><button type="button" class="btn" data-a="self" data-ok="1">${st.it.t === 'say' ? 'It was clear' : 'I had it'}</button></div>`;
    function body() {
      const x = st.it;
      switch (x.t) {
        case 'choose':
          // The options are shown in a fixed, per-question shuffled order, so the place of the answer gives nothing away.
          return `<div class="q">${qHtml(x.q)}</div><div class="opts${x.options.length < 4 && x.options.every(s => s.length <= 9) ? ' side' : ''}">${EN.shuffle(x.options, x.id || x.q).map(k => `<button type="button" class="opt${mark(k)}" data-a="opt" data-i="${k}"${dis()}>${esc(x.options[k])}</button>`).join('')}</div>`;
        case 'hear':
          return `<h2>Which word do you hear?</h2><div class="rowx"><button type="button" class="round big" data-a="hear" aria-label="Play the word again">${ICON.play}</button><div class="opts side grow">${x.options.map((s, k) => `<button type="button" class="opt${mark(k)}" data-a="opt" data-i="${k}"${dis()}>${esc(s)}</button>`).join('')}</div></div>`;
        case 'stress':
          return `${x.q ? `<p class="small kick">${esc(x.q)}</p>` : ''}<h2>${x.w.includes(' ') ? 'Tap the strongest word' : 'Tap the strong part of the word'}</h2><div class="rowx"><button type="button" class="round line" data-a="hear" aria-label="Hear the word">${ICON.play}</button><div class="opts side grow">${x.syl.map((s, k) => `<button type="button" class="pick${mark(k)}" data-a="opt" data-i="${k}"${dis()}>${esc(s)}</button>`).join('')}</div></div>`;
        case 'fill': {
          let [a, b] = x.q.split('___'), ask = '';
          // A list question with its example: the question on its own line, the gapped sentence below it.
          if (x.src === 'list') { const m = /^(.*[?:)])\s+(\S.*)?$/.exec(a); if (m && (m[2] || b.trim())) { ask = m[1]; a = m[2] || ''; } }
          return `<h2>${x.src === 'list' && !ask ? 'Type the answer' : 'Type the missing word'}</h2>${ask ? `<p class="small kick">${esc(ask)}</p>` : ''}<div class="q">${esc(a)}<input class="inp" id="ans" size="8" data-enter="check" aria-label="The missing word" value="${esc(st.a || '')}" ${NOFIX}${dis()}>${esc(b)}</div>`;
        }
        case 'dictate':
          return `<h2>Type what you hear</h2><div class="rowx"><button type="button" class="round big" data-a="hear" aria-label="Play the sentence">${ICON.play}</button><button type="button" class="btn ghost" data-a="hearSlow">Slower</button></div><input class="inp wide" id="ans" data-enter="check" aria-label="The sentence you hear" placeholder="Type the sentence" value="${esc(st.a || '')}" ${NOFIX}${dis()}>`;
        case 'fix':
          // Many of these are habits that are understood, not errors, so the heading does not call them wrong
          // unless the item says so (err: true).
          return `<h2>${x.err ? 'Fix this sentence' : 'Write it the standard way'}</h2><div class="wrongbox">${esc(x.wrong)}</div>${st.tm ? tileBox(st.wt.tiles, st.wt.end) : `<textarea class="inp wide" id="ans" rows="2" data-enter="check" aria-label="Your corrected sentence" ${NOFIX}${dis()}>${esc(st.a == null ? x.wrong : st.a)}</textarea>`}${swLink()}`;
        case 'order':
          return `<h2>Put the words in order</h2>${tileBox(x.tiles, x.end, true)}`;
        case 'place': {
          const gapBtn = (k, label) => `<button type="button" class="gap" data-a="gap" data-i="${k}" aria-pressed="${st.gap === k}" aria-label="${esc(label)}"${dis()}>${st.gap === k && st.word ? esc(st.word) : '+'}</button>`;
          const cells = x.words.map((w, k) => `${gapBtn(k, `Place before ${w}`)}<b>${esc(w)}</b>`).join('') + gapBtn(x.words.length, 'Place at the end');
          const ask = st.gap !== null && x.options && !st.done ? `<h2>Which word goes there?</h2><div class="opts side">${x.options.map((s, k) => `<button type="button" class="pick" data-a="gword" data-i="${k}" aria-pressed="${st.word === s}">${esc(s)}</button>`).join('')}</div>` : '';
          return `<h2>One word is missing. Tap the place where it goes.</h2><div class="sentence">${cells}</div>${ask}`;
        }
        case 'match': {
          // One line is "open" at a time (the first empty one, or the one tapped); a partner from the pool fills it.
          // After Check every line shows right or wrong, with the right partner under a wrong one.
          const used = new Set(st.pairs.filter(v => v !== null));
          const row = (l, k) => { const v = st.pairs[k], good = st.done && v === k, on = !st.done && k === st.sel;
            return `<div class="mrow${v === null ? ' mt' : ''}${on ? ' on' : ''}${st.done ? (good ? ' ok' : ' no') : ''}"><button type="button" class="mleft" data-a="msel" data-i="${k}"${dis()}>${esc(l)}</button>${v === null ? `<button type="button" class="mslot" data-a="msel" data-i="${k}"${dis()}>${on ? 'choose below' : 'tap'}</button>` : `<button type="button" class="tile" data-a="unpair" data-i="${k}"${dis()} aria-label="${esc(x.right[v])}. Tap to take it back.">${esc(x.right[v])}</button>`}${st.done && !good ? `<span class="small mfix">${esc(x.right[k])}</span>` : ''}</div>`; };
          return `<h2>Match the pairs</h2><p class="small kick">Tap a line, then its partner. Tap a partner again to take it back.</p><div class="mrows">${x.left.map(row).join('')}</div>
            <div class="pool">${st.order.filter(k => !used.has(k)).map(k => `<button type="button" class="tile" data-a="pair" data-i="${k}">${esc(x.right[k])}</button>`).join('')}</div>`;
        }
        case 'say':
          return `<h2>Say it aloud</h2><div class="q">${esc(x.text)}</div>
            <div class="rowx"><button type="button" class="round line" data-a="hear" aria-label="Hear it">${ICON.play}</button>${A.canRecord ? `<button type="button" class="round${st.rec ? ' rec' : ''}" data-a="rec" aria-label="${st.rec ? 'Stop recording' : 'Record yourself'}">${st.rec ? ICON.stop : ICON.mic}</button>` : ''}<span class="small grow">${esc(st.msg || (st.rec ? 'Recording. Tap to stop.' : 'Listen, then record yourself and compare.'))}</span></div>
            ${st.take ? '<button type="button" class="btn ghost" data-a="playback">Play my recording</button>' : ''}${st.heard !== null ? `<p class="small">The machine heard: <b>${esc(st.heard || 'nothing clear')}</b></p>` : ''}${st.done ? '' : selfBtns()}`;
        case 'build': {
          // One block at a time. The box starts with the sentence so far; the learner works the new block in.
          const line = (cls, add, main, sub) => `<div class="bl-line ${cls}">${add ? `<span class="bl-add">+ ${esc(add)}</span>` : '<span class="bl-add">Start</span>'}<b>${esc(main)}</b>${sub ? `<span class="small"><span class="strike">${esc(sub)}</span></span>` : ''}</div>`;
          const rows = [line('start', '', x.start)].concat(st.parts.map((pt, j) => line(pt.ok ? 'ok' : 'no', x.steps[j].add, pt.ok ? pt.a : x.steps[j].answers[0], pt.ok ? '' : pt.a)));
          const now = !st.done && st.k < x.steps.length ? `<div class="bl-line now"><span class="bl-add">+ ${esc(x.steps[st.k].add)}</span><input class="inp wide" id="ans" data-enter="bstep" aria-label="The whole new sentence" value="${esc(st.draft == null ? EN.stepBefore(x, st.k) : st.draft)}" ${NOFIX}></div><button type="button" class="btn" data-a="bstep">Check step ${st.k + 1} of ${x.steps.length}</button>` : '';
          return `<h2>Grow the sentence</h2><p class="small kick">Each step adds one block. Work it into the sentence and type the whole new sentence.</p><div class="bl">${rows.join('')}${now}</div>`;
        }
        case 'upgrade':
          return `<h2>Say it the professional way</h2><p class="small kick">${esc(x.ask)}</p><div class="wrongbox plain"><span class="kick">Before</span>${esc(x.plain)}</div>${st.tm ? tileBox(st.wt.tiles, st.wt.end) : `<textarea class="inp wide" id="ans" rows="3" data-enter="check" aria-label="Your version" placeholder="Your version: the same message, said well" ${NOFIX}${dis()}>${esc(st.a || '')}</textarea>`}${swLink()}`;
        case 'role': {
          // A short scene: the other person speaks (and is heard), the learner answers, the model line follows each answer.
          const them = (t, i) => `<div><small>${esc(x.who)}</small><button type="button" data-a="rsay" data-i="${i}">${ICON.play.replace('width="20" height="20"', 'width="14" height="14"')} ${esc(t)}</button></div>`;
          let out = '';
          x.turns.forEach((tn, j) => {
            if (j > st.k) return;
            out += them(tn.they, j);
            const pt = st.parts[j];
            if (pt) out += `<div class="r ${pt.ok ? 'ok' : 'no'}"><small>You ${pt.ok ? '✓' : '✗'}</small><button type="button" data-a="sayT" data-t="${esc(pt.a)}">${esc(pt.a)}</button></div>${pt.exact ? '' : `<div class="r mdl"><small>${pt.ok ? 'Another good way' : 'A good way to say it'}</small><button type="button" data-a="sayT" data-t="${esc(tn.model)}">${esc(tn.model)}</button>${pt.ok || !pt.miss.length ? '' : `<span class="small kick">${esc(pt.miss.join('. '))}.</span>`}</div>`}`;
          });
          if (st.done && x.end) out += them(x.end, -1);
          const now = !st.done && st.k < x.turns.length ? `<div class="rp-now"><p class="rp-ask"><b>Your turn.</b> ${esc(x.turns[st.k].ask)}</p><textarea class="inp wide" id="ans" rows="2" data-enter="rstep" aria-label="Your line" placeholder="Type or say your line" ${NOFIX}>${esc(st.draft || '')}</textarea>
            <div class="rowx">${A.canRecord ? `<button type="button" class="round${st.rec ? ' rec' : ''}" data-a="rrec" aria-label="${st.rec ? 'Stop recording' : 'Say it instead'}">${st.rec ? ICON.stop : ICON.mic}</button>` : ''}<span class="small grow">${esc(st.msg || (A.canRecord ? 'Type it, or tap the microphone and say it.' : ''))}</span><button type="button" class="btn" data-a="rstep">Say it</button></div></div>` : '';
          return `<h2>${esc(x.title)}</h2><p class="small kick">${esc(x.scene)}</p><div class="tk rp">${out}</div>${now}`;
        }
        case 'recall':
          return `<h2>You said this in a talk. Say it the right way, aloud.</h2><div class="wrongbox">${esc(x.said)}</div>${st.shown ? `<div class="fb good"><span class="ans">${esc(x.better)}</span><span class="small">Kind of mistake: ${esc(x.kind)}</span></div>${st.done ? '' : selfBtns()}` : '<button type="button" class="btn ghost" data-a="reveal">Show the better way</button>'}`;
        default: return '';
      }
    }
    // An upgrade says what was missing, and always shows good answers: there is more than one right way.
    function upgradeFb(x) {
      const r = EN.checkLine(x, st.a), miss = r.checks.filter(c => !c.ok);
      const others = x.answers.filter(a => !EN.same(a, st.a)).slice(0, 2);
      return `${miss.length ? `<ul class="pts small">${miss.map(c => `<li>${esc(c.text)}</li>`).join('')}</ul>` : ''}<span class="small kick">${st.ok ? 'Other good ways' : 'Good ways to say it'}</span>${others.map(a => `<span class="ans">${esc(a)}</span>`).join('')}`;
    }
    function feedback() {
      const x = st.it, ok = st.ok, own = x.t === 'say' || x.t === 'recall', why = x.why || (ok ? x.yes : x.no) || '';
      const showAns = !own && !['build', 'upgrade', 'role', 'match'].includes(x.t) && (!ok || ['fix', 'order', 'dictate', 'place'].includes(x.t));
      const last = i + 1 >= queue.length && !(round === 1 && o.again && redo.length);
      // A tile sentence built in the other clause order is right too: say so, and show the comma rule.
      const swapped = ok && x.t === 'order' && !x.answers.some(a => EN.same(a, st.a.join(' ')));
      const fxn = st.fx ? ' fxn' : ''; st.fx = false;
      return `<div class="fb ${ok ? 'good' : 'bad'}${fxn}" aria-live="polite"><b class="v"><i class="fbi" aria-hidden="true">${ok ? UI.check : ICON.x}</i>${ok ? 'Right' : own ? 'Not yet. It comes back in your next review.' : x.t === 'build' || x.t === 'role' ? 'Not every line was right. Read the corrected lines above.' : 'Not quite'}</b>${swapped ? `<span class="small">Your order is right too. When the part with if, when or because comes first, write a comma after it. The other order:</span>` : ''}${showAns ? `<span class="ans">${esc(EN.answerText(x))}</span>` : ''}${x.t === 'upgrade' ? upgradeFb(x) : ''}${why ? `<span class="small">${o.rich ? o.rich(why) : esc(why)}</span>` : ''}</div>
        ${!ok && !own && o.onFlag && !st.flagged && !['choose', 'hear', 'stress', 'place', 'match'].includes(x.t) ? '<button type="button" class="link" data-a="flag">I think my answer is right</button>' : ''}${st.flagged ? '<p class="msg">Saved. This one will not count against you, and it will be looked at.</p>' : ''}
        <button type="button" class="btn" data-a="next" id="nextBtn">${esc(last ? o.endLabel || 'Continue' : 'Next')}</button>`;
    }
    function draw() {
      if (mine !== alive) return;
      const label = o.bare ? o.label : round === 1 ? `${o.label} ${i + 1} of ${queue.length}` : `The ones you missed, once more: ${i + 1} of ${queue.length}`;
      host.innerHTML = `<p class="kick">${esc(label)}</p><section class="card${st.fx ? ' fxa' : ''}">${body()}</section>${st.done ? feedback() : TYPED.includes(st.it.t) ? `<button type="button" class="btn" data-a="check"${ready() ? '' : ' disabled'}>Check</button>` : ''}${o.skip && !st.done ? '<button type="button" class="link idk" data-a="idk">I don\'t know</button>' : ''}`;
      if (o.onDraw) o.onDraw({ i, n: queue.length, round, done: st.done, it: st.it });
      else if (!o.bare) partFill(round > 1 ? 1 : (i + (st.done ? 1 : 0)) / queue.length);
    }
    // Check is live only when there is an answer to check.
    function ready() {
      const x = st.it;
      if (x.t === 'order') return st.built.length === x.tiles.length;
      if (st.tm) return st.built.length >= 3 && !(x.t === 'fix' && EN.same(builtText(), x.wrong));
      if (x.t === 'place') return st.gap !== null && Boolean(st.word);
      if (x.t === 'match') return !st.pairs.includes(null);
      return st.a !== null && String(st.a).trim() !== '' && (x.t !== 'fix' || !EN.same(st.a, x.wrong));
    }
    const sayIt = slow => { const x = st.it; A.speak(x.t === 'stress' ? x.w : x.t === 'say' ? x.text : x.t === 'recall' ? x.better : x.say, { slow, model: x.t === 'hear' || x.t === 'stress' || x.src === 'sound' }); };
    function show() {
      const x = queue[i];
      st = { it: x, done: false, ok: null, a: null, built: [], gap: null, word: null, pairs: [], order: null, shown: false, flagged: false, heard: null, take: null, rec: false, msg: '', k: 0, parts: [], draft: null, sel: 0 };
      if (x.t === 'order') st.order = EN.shuffle(x.tiles, x.id);
      st.wt = EN.wordTiles(x); st.tm = Boolean(st.wt) && tilesOn();
      if (st.wt) st.order = EN.shuffle(st.wt.tiles, x.id + '.t');
      if (x.t === 'match') { st.order = EN.shuffle(x.right, x.id); st.pairs = x.left.map(() => null); }
      draw();
      if (x.t === 'hear' || x.t === 'dictate') sayIt(false);
      if (x.t === 'role') A.speak(x.turns[0].they);
      const a = $('ans'); if (a && !phone) { a.focus(); if (a.setSelectionRange) a.setSelectionRange(a.value.length, a.value.length); }
    }
    function verdict(ok, a) {
      if (st.done) return;
      st.done = true; st.ok = ok; st.a = a; st.fx = true;
      if (!o.quick) cue(ok);
      if (round === 1) { if (ok) right++; else redo.push(st.it); answered(st.it, ok, o.src); if (o.onItem) o.onItem(st.it, ok); }
      // o.quick (the first check): no right or wrong shown, the tap is marked and the next question comes at once.
      if (o.quick) {
        host.querySelectorAll('[data-a="opt"]').forEach(b => { b.disabled = true; if (Number(b.dataset.i) === a) b.classList.add('chosen'); });
        host.querySelectorAll('.idk,[data-a="check"]').forEach(b => { b.disabled = true; });
        if (o.onDraw) o.onDraw({ i, n: queue.length, round, done: true, it: st.it }); else partFill((i + 1) / queue.length);
        const at = i; setTimeout(() => { if (mine === alive && i === at) act.next(); }, 280);
        return;
      }
      draw();
      const n = $('nextBtn'); if (n) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' }); }
    }
    const act = {
      opt: t => verdict(EN.check(st.it, Number(t.dataset.i)), Number(t.dataset.i)),
      idk: () => verdict(false, null),
      check() {
        const x = st.it;
        if (x.t === 'order') { if (st.built.length < x.tiles.length) return; const a = st.built.map(k => x.tiles[k]); verdict(EN.check(x, a), a); return; }
        if (x.t === 'place') { if (st.gap === null || !st.word) return; const a = { gap: st.gap, word: st.word }; verdict(EN.check(x, a), a); return; }
        if (x.t === 'match') { if (st.pairs.includes(null)) return; verdict(EN.check(x, st.pairs), st.pairs.slice()); return; }
        if (st.tm) { if (!ready()) return; const a = builtText(); verdict(EN.check(x, a), a); return; }
        const v = $('ans').value.trim(); if (!v) return;
        verdict(EN.check(x, v), v);
      },
      tile: t => { st.built.push(Number(t.dataset.i)); draw(); },
      untile: t => { st.built.splice(Number(t.dataset.i), 1); draw(); },
      // Typing or tiles: the choice is kept for this device (Settings shows it too).
      mode() { const box = $('ans'); st.tm = !st.tm; A.saveSettings({ tiles: st.tm }); st.built = []; if (box && !st.tm) st.a = null; draw(); const a = $('ans'); if (a && !phone) a.focus(); },
      gap: t => { st.gap = Number(t.dataset.i); st.word = st.it.options ? null : st.it.word; draw(); },
      gword: t => { st.word = st.it.options[Number(t.dataset.i)]; draw(); },
      pair: t => { const k = st.pairs[st.sel] === null ? st.sel : st.pairs.indexOf(null); if (k < 0) return; st.pairs[k] = Number(t.dataset.i); const n = st.pairs.length, nx = st.pairs.map((_, j) => (k + 1 + j) % n).find(j => st.pairs[j] === null); st.sel = nx === undefined ? -1 : nx; draw(); },
      unpair: t => { st.pairs[Number(t.dataset.i)] = null; st.sel = Number(t.dataset.i); draw(); },
      msel: t => { st.sel = Number(t.dataset.i); draw(); },
      hear: () => sayIt(false), hearSlow: () => sayIt(true),
      reveal: () => { st.shown = true; draw(); A.speak(st.it.better); },
      sayT: t => A.speak(t.dataset.t),
      bstep() {
        const x = st.it, v = $('ans').value.trim(); if (!v) return;
        st.parts.push({ a: v, ok: EN.checkStep(x, st.k, v) }); st.k++; st.draft = null;
        if (st.k >= x.steps.length) { verdict(st.parts.every(pt => pt.ok), st.parts.map(pt => pt.a)); return; }
        draw(); const a = $('ans'); if (a && !phone) { a.focus(); a.setSelectionRange(a.value.length, a.value.length); }
      },
      rsay: t => { const i = Number(t.dataset.i); A.speak(i < 0 ? st.it.end : st.it.turns[i].they); },
      rstep() {
        const x = st.it, v = $('ans').value.trim(); if (!v || st.rec) return;
        const r = EN.checkLine(x.turns[st.k], v);
        st.parts.push({ a: v, ok: r.ok, exact: r.exact, miss: r.checks.filter(c => !c.ok).map(c => c.text) }); st.k++; st.draft = null; st.msg = '';
        if (st.k >= x.turns.length) { if (x.end) A.speak(x.end); verdict(st.parts.every(pt => pt.ok), st.parts.map(pt => pt.a)); return; }
        draw(); A.speak(x.turns[st.k].they);
      },
      async rrec() {
        const box = $('ans'); if (box) st.draft = box.value;
        if (st.rec) {
          st.rec = false; st.msg = 'Listening to your recording...'; draw();
          const take = await A.recStop(); if (mine !== alive || !take) return;
          const tr = await A.transcribe(take, null); if (mine !== alive) return;
          if (tr.text) { st.draft = tr.text; st.msg = 'This is what the machine heard. Correct it if it misheard, then tap "Say it".'; }
          else st.msg = 'The machine could not turn it into text here. Type what you said.';
          draw(); return;
        }
        try { await A.recStart(); st.rec = true; st.msg = 'Recording. Tap to stop.'; } catch (e) { st.msg = e.message; }
        draw();
      },
      self: t => verdict(t.dataset.ok === '1', t.dataset.ok === '1'),
      playback: () => { if (st.take) A.play(st.take.blob); },
      async rec() {
        if (st.rec) {
          st.rec = false; st.msg = 'Listening to your recording...'; draw();
          const take = await A.recStop(); if (mine !== alive || !take) return;
          st.take = take; st.msg = 'Play it back. Does it sound like the model?'; draw();
          const tr = await A.transcribe(take, null); if (mine !== alive) return;
          if (tr.text !== null) { st.heard = tr.text; draw(); }
          return;
        }
        try { await A.recStart(); st.rec = true; st.msg = ''; st.heard = null; } catch (e) { st.msg = e.message; }
        draw();
      },
      flag() {
        st.flagged = true; setNote('f.' + st.it.id, `answer: ${JSON.stringify(st.a)}`);
        const k = redo.indexOf(st.it); if (k >= 0) redo.splice(k, 1);          // it does not come back in "once more" either
        if (o.onFlag) o.onFlag(st.it);
        draw();
      },
      next() {
        A.stop(); A.stopPlay();
        if (++i < queue.length) { show(); return; }
        if (round === 1 && o.more) { const extra = o.more() || []; o.more = null; if (extra.length) { queue = queue.concat(extra); total += extra.length; show(); return; } }
        if (round === 1 && o.again && redo.length) { queue = redo.slice(); i = 0; round = 2; show(); return; }
        o.onEnd({ right, total });
      },
    };
    host.addEventListener('input', e => {
      if (e.target.id !== 'ans' || !st || st.done) return;
      const b = host.querySelector('[data-a="check"]'), v = e.target.value.trim();
      if (b) b.disabled = !v || (st.it.t === 'fix' && EN.same(v, st.it.wrong));
    });
    show();
    return { act };
  }

  /* ---------------- the read-aloud tool ---------------- */
  // Used in a session and from the Read aloud tab. o.onTake(numbers) is called after every take.
  function readTool(host, story, key, o) {
    o = o || {};
    const text = EN.parseStory(story), sents = text.sentences.map(s => s.plain), mine = alive + 0;
    let mode = 'ready', res = null, take = null, msg = '', busy = '', t0 = 0, tick = null;
    const live = () => mine === alive;
    const para = () => { const miss = new Set(res && res.missed ? res.missed.map(m => m.i) : []); return text.words.map((w, i) => `<span class="w${w.strong ? ' st' : ''}${miss.has(i) ? ' miss' : ''}" data-s="${w.s}">${esc(w.w)}</span>${w.pause ? ` <span class="pz" aria-hidden="true">${w.pause === 2 ? '||' : '|'}</span>` : ''} `).join(''); };
    const light = i => host.querySelectorAll('.w').forEach(n => n.classList.toggle('cur', Number(n.dataset.s) === i));
    const tile = (big, small, warn) => `<div class="tl"><b>${esc(big)}</b><span${warn ? ' class="warn"' : ''}>${esc(small)}</span></div>`;
    function result() {
      const r = res;
      if (r.silent) return '<p class="msg bad">No voice was heard in that recording. Check the microphone, hold the phone closer, and try again.</p>';
      const u = r.u !== undefined && r.u !== null ? tile(`${r.u}%`, `understood: ${r.ok} of ${r.of} words`) : tile(r.checking ? '...' : '-', r.checking ? 'the machine is listening' : 'no word check this time');
      const p = r.wpm ? tile(String(r.wpm), `words a minute: ${r.paceText}`, r.paceKey === 'fast' || r.paceKey === 'toofast') : tile('-', 'pace not measured');
      const z = r.kept !== undefined && r.kept !== null ? tile(`${r.kept} / ${r.known}`, 'pauses kept at the marks') : r.pauses !== null ? tile(String(r.pauses), `pauses made; the text marks ${r.marks}`) : tile('-', 'pauses not measured');
      const missed = r.missed && r.missed.length ? `<p class="small"><b>Not understood.</b> Tap a word to hear it, then say it three times.</p><div class="missed">${r.missed.slice(0, 12).map(m => `<button type="button" data-a="rWord" data-w="${esc(m.w)}"><b>${esc(m.w)}</b><span>${m.heard ? `heard "${esc(m.heard)}"` : 'not heard'}</span></button>`).join('')}</div>` : r.u === 100 ? '<p class="msg good">Every scored word was understood.</p>' : '';
      const note = r.u !== undefined && r.u !== null ? `<p class="small kick">The machine guesses from context: ${r.u}% means it understood you, not that every sound was exact. Names are not scored.</p>` : r.why ? `<p class="msg">${esc(r.why)}</p>` : '';
      return `<div class="tiles">${u}${p}${z}</div>${missed}${note}`;
    }
    function draw() {
      if (!live()) return;
      const secs = Math.max(10, Math.round(text.words.length / 2.2 / 5) * 5);
      host.innerHTML = `<section class="card"><p class="para" id="rpara">${para()}</p></section>` + (
        mode === 'ready' ? `${o.plain ? '' : `<div class="two"><button type="button" class="btn ghost" data-a="rHear">${busy === 'hear' ? `${ICON.stop} Stop` : `${ICON.play} Hear it first`}</button><button type="button" class="btn ghost" data-a="rEcho">Practise line by line</button></div>`}
          <button type="button" class="btn" data-a="rRec"${A.canRecord ? '' : ' disabled'}>${ICON.mic} Record · about ${secs} seconds</button>
          <p class="small kick">${A.canRecord ? 'Aim for 120 to 150 words a minute. That is slower than it feels.' : 'This browser cannot record. Read it aloud anyway, twice.'}</p>`
        : mode === 'rec' ? `<button type="button" class="btn rec" data-a="rStop">${ICON.stop} Stop · <span id="rt">0:00</span></button><p class="small kick">Read to the end, then tap Stop.</p>`
        : mode === 'busy' ? '<p class="msg">Measuring your reading...</p>'
        : mode === 'echo' ? '<div id="echo"></div>'
        : `${result()}<div class="two"><button type="button" class="btn ghost" data-a="rPlay">Play my recording</button><button type="button" class="btn ghost" data-a="rAgain">Try again</button></div>`
      ) + (msg ? `<p class="msg bad" id="rmsg">${esc(msg)}</p>` : '<p class="msg" id="rmsg" aria-live="polite"></p>');
    }
    const lite = r => ({ u: r.u === undefined ? null : r.u, ok: r.ok || 0, of: r.of || 0, wpm: r.wpm || null, p: r.pauses, kept: r.kept === undefined ? null : r.kept, marks: r.marks, secs: Math.round(r.secs || 0), m: (r.missed || []).map(x => x.w.toLowerCase()).slice(0, 12) });
    async function listen(kind) {
      if (busy) { A.stop(); busy = ''; light(-1); draw(); return; }
      busy = kind; draw();
      await A.speakAll(sents, {
        onEach: (i, who) => { if (!live()) return; light(i); const m = $('rmsg'); if (m) m.textContent = who === 'you' ? 'Your turn: say the same sentence.' : ''; },
      });
      if (!live()) return;
      busy = ''; light(-1); draw();
    }
    Object.assign(ACT, {
      rHear: () => listen('hear'),
      rEcho: () => { A.stop(); busy = ''; mode = 'echo'; msg = ''; draw(); echoTool($('echo'), sents, light, live, () => { mode = 'ready'; draw(); }); },
      rWord: t => A.speak(t.dataset.w, { model: true }),
      rPlay: () => { if (take) A.play(take.blob); },
      rAgain: () => { A.stopPlay(); mode = 'ready'; res = null; msg = ''; draw(); },
      async rRec() {
        A.stop(); busy = ''; msg = '';
        try { await A.recStart(); } catch (e) { msg = e.message; draw(); return; }
        if (!live()) { A.recCancel(); return; }
        mode = 'rec'; t0 = Date.now(); draw();
        clearInterval(tick); tick = setInterval(() => { const n = $('rt'); if (!live() || mode !== 'rec' || !n) { clearInterval(tick); return; } n.textContent = clock((Date.now() - t0) / 1000); }, 500);
      },
      async rStop() {
        clearInterval(tick); mode = 'busy'; draw();
        take = await A.recStop(); if (!live()) return;
        if (!take) { mode = 'ready'; msg = 'Nothing was recorded. Try again.'; draw(); return; }
        const an = await A.analyse(take.blob); if (!live()) return;
        const span = an && !an.silent ? an.end - an.start : take.secs, pc = EN.pace(text.words.length, span);
        res = { silent: Boolean(an && an.silent), secs: span, wpm: pc && pc.wpm, paceKey: pc && pc.key, paceText: pc && pc.text, pauses: an && !an.silent ? an.pauses.length : null, marks: text.marks, checking: !(an && an.silent) };
        mode = 'done'; draw();
        if (res.silent) return;
        const tr = await A.transcribe(take, an); if (!live()) return;
        res.checking = false;
        if (tr.text === null) res.why = tr.why;
        else {
          const heard = tr.words ? tr.words.map(x => x.w).join(' ') : tr.text, sc = EN.scoreReading(text, heard);
          Object.assign(res, { u: sc.pct, ok: sc.ok, of: sc.scored, missed: sc.missed });
          if (tr.words) {
            const times = tr.words.flatMap(x => EN.norm(x.w).split(' ').filter(Boolean).map(() => ({ start: x.start, end: x.end })));
            const pm = times.length === sc.heard.length ? EN.pausesAtMarks(text, sc, times) : null;      // "can not" is one word to us, two to the machine
            if (pm && pm.total && pm.known >= pm.total * 0.6) { res.kept = pm.kept; res.known = pm.known; }
          }
        }
        draw();
        A.saveTake(key, take.blob, lite(res));
        A.loadTake(key + '.first').then(first => { if (!first) A.saveTake(key + '.first', take.blob, lite(res)); });
        logIt(Object.assign({ slug: o.unit || 'own', k: 'read' }, lite(res)));
        if (o.onTake) o.onTake(lite(res));
      },
    });
    draw();
  }

  /* ---------------- the daily session ---------------- */
  const CUR = 'english.cur';
  let S = null;
  const SEG = { warm: 0, story: 1, pattern: 2, drills: 2, use: 2, words: 3, sound: 4, read: 4, write: 5, speak: 5, done: 5, ctest: 2, cwrite: 5, dtest: 2, dread: 4 };
  // Session kinds: full (a lesson), short (the 10-minute session), rev (the review queue), review (an old kind: reviews
  // and reading), check (a unit test), diag (the first check). A session is kept until it is finished or closed, on any
  // later day too: someone who studies on irregular days must never lose a half-done lesson.
  const KINDS = {
    full: ['warm', 'story', 'pattern', 'drills', 'use', 'words', 'sound', 'read', 'write', 'speak', 'done'],
    short: ['warm', 'read', 'speak', 'done'], review: ['warm', 'read', 'done'], rev: ['warm', 'done'],
    check: ['ctest', 'read', 'cwrite', 'done'], diag: ['dtest', 'dread', 'done'],
  };
  const SCREEN = {};
  // A review, or a 10-minute session, never replaces a half-done lesson or unit test kept here.
  const keepsOther = () => { if (!S || (S.kind !== 'rev' && S.kind !== 'short')) return false; const c = resumable(); return Boolean(c && (c.kind !== S.kind || c.day !== S.day)); };
  const saveCur = () => { if (S && S.kind === 'rev') return; if (keepsOther()) return; try { localStorage.setItem(CUR, JSON.stringify(S)); } catch (e) { /* not kept */ } };
  const resumable = () => { const c = store.get(CUR, null); return c && EN.day(c.day) && KINDS[c.kind] && Array.isArray(c.screens) && c.screens[c.i] && c.screens[c.i] !== 'done' ? c : null; };
  const hasItem = id => Boolean(getItem(id));
  const warmNow = () => EN.warmup(P, today(), hasItem).map(x => x.id);
  // The review queue: every mistake and every word that is due, one count everywhere. A run takes REV_RUN of them,
  // mistakes and words taking turns.
  const REV_RUN = 20;
  const dueAll = () => EN.warmup(P, today(), hasItem, 100000);
  const dueCount = () => dueAll().length;
  const reviewIds = () => {
    const all = EN.warmup(P, today(), hasItem, REV_RUN), b = all.filter(x => x.kind === 'bank'), w = all.filter(x => x.kind !== 'bank'), out = [];
    while (b.length || w.length) { if (b.length) out.push(b.shift().id); if (w.length) out.push(w.shift().id); }
    return out;
  };
  // The bar shows one segment per part this kind of session has (six for a lesson, three for a unit test).
  // The part in progress fills as its screens and questions are done (partFill), so every answer moves the bar.
  const segFrac = f => { const cur = S.screens[S.i], own = S.screens.filter(x => SEG[x] === SEG[cur] && x !== 'done'); return Math.max(0, Math.min(1, (own.indexOf(cur) + (f || 0)) / Math.max(1, own.length))); };
  function sbar(label) {
    const parts = [...new Set(S.screens.filter(x => x !== 'done').map(x => SEG[x]))], seg = SEG[S.screens[S.i]], at = S.screens[S.i] === 'done' ? parts.length : parts.indexOf(seg);
    return `<div class="sbar"><a class="x" href="#home" aria-label="Close the session. Your place is kept.">${ICON.x}</a><div class="segs" style="--n:${parts.length}" role="img" aria-label="Part ${at + 1} of ${parts.length}">${parts.map((_, k) => `<i class="${k < at ? 'done' : k === at ? 'now' : ''}"${k === at ? ` style="--f:${segFrac(0).toFixed(3)}"` : ''}></i>`).join('')}</div><span class="kick">${esc(label)}</span></div>`;
  }
  const partFill = f => { if (!S || document.body.dataset.mode !== 'session') return; const n = view.querySelector('.segs i.now'); if (n) n.style.setProperty('--f', segFrac(f).toFixed(3)); };
  function startSession(n, kind, week, warmIds) {
    const warm = warmIds || warmNow();
    const screens = KINDS[kind].filter(s => (s !== 'warm' || warm.length) && (s !== 'write' || EN.day(n).write) && (s !== 'use' || (EN.day(n).use || []).length));
    S = { day: n, kind, week: week || null, screens, i: 0, at: Date.now(), spent: 0, date: today(), warm, right: 0, total: 0, missed: 0, ra: null, dg: {} };
    saveCur();
    if (location.hash === '#s') route(); else location.hash = '#s';
  }
  // Time counts only while a step is open, and at most 10 minutes for one step, so a long break is not counted.
  function go(k) { S.spent = (S.spent || 0) + Math.min(600000, Math.max(0, Date.now() - (S.at || Date.now()))); S.at = Date.now(); S.i = k; saveCur(); SCREEN[S.screens[k]](); window.scrollTo(0, 0); }
  const next = () => go(S.i + 1);

  const startReview = () => { const ids = reviewIds(); if (!ids.length) { toast('Nothing is due. Well done.'); return; } startSession(EN.day(EN.currentDay(P) || EN.TOTAL_DAYS) ? EN.currentDay(P) || EN.TOTAL_DAYS : 1, 'rev', null, ids); };
  SCREEN.warm = () => {
    const items = S.warm.map(getItem).filter(Boolean), rev = S.kind === 'rev';
    if (!items.length) { next(); return; }
    paint(`${sbar(rev ? 'Review' : 'Warm-up')}<p class="small kick">${rev ? 'Words and mistakes from your lessons, just before you forget them.' : 'First, a few words and mistakes from before.'}</p><div id="run"></div>`, {}, 'session');
    const result = (it, ok) => { S.total++; if (ok) S.right++; saveCur(); if (it.src === 'word') EN.wordResult(P, it.id.split('.')[1], ok, today()); else EN.bankResult(P, it.id, ok, today()); const g = grRef(it.id); if (g) EN.grAnswer(P, g.t, g.i, ok, today()); saveP(); };
    RUN = Runner($('run'), items, { label: 'Question', src: 'warm', onItem: result, onFlag: it => { if (it.src !== 'word') { EN.bankDrop(P, it.id); saveP(); } }, onEnd: next });
  };

  SCREEN.story = () => {
    const day = EN.day(S.day), s = day.story, text = EN.parseStory(s), sents = text.sentences.map(x => x.plain), mine = alive + 1;
    let slow = false, playing = false;
    const picked = s.questions.map(() => null);
    const light = i => view.querySelectorAll('#para .w').forEach(n => { const k = Number(n.dataset.s); n.classList.toggle('cur', k === i); n.classList.toggle('later', i >= 0 && k > i); });
    const qBlock = k => {
      const q = s.questions[k], a = picked[k];
      return `<div class="between"><h2>${esc(q.q)}</h2><span class="kick">${k + 1} of ${s.questions.length}</span></div><div class="opts">${EN.shuffle(q.options, q.id || q.q).map(j => `<button type="button" class="opt${a === null ? '' : j === q.answer ? ' right' : j === a ? ' wrong' : ''}" data-a="sq" data-q="${k}" data-i="${j}"${a === null ? '' : ' disabled'}>${esc(q.options[j])}</button>`).join('')}</div>${a === null ? '' : `<p class="small" aria-live="polite">${esc(q.why)}</p>`}`;
    };
    paint(`${sbar('Story')}
      <div><p class="kick">Listen first. Do not read aloud yet.</p><h1>${esc(s.title)}</h1></div>
      <div class="rowx"><button type="button" class="btn grow" data-a="play" id="playBtn">${ICON.play} Play the story</button><button type="button" class="pick" data-a="slow" aria-pressed="false">Slow</button></div>
      <section class="card"><p class="para tap" id="para">${text.words.map(w => `<span class="w" data-a="sent" data-s="${w.s}">${esc(w.w)} </span>`).join('')}</p><p class="small kick">${A.canListen ? 'Tap any sentence to hear it again.' : 'This browser has no voice. Read the story silently.'}</p></section>
      ${s.questions.map((q, k) => `<section class="card" id="q${k}">${qBlock(k)}</section>`).join('')}
      <button type="button" class="btn" data-a="next">Continue</button>`, {
      next,
      slow: t => { slow = !slow; t.setAttribute('aria-pressed', String(slow)); },
      sent: t => { playing = false; $('playBtn').innerHTML = `${ICON.play} Play the story`; const i = Number(t.dataset.s); light(i); A.speak(sents[i], { slow }).then(() => { if (mine === alive && !playing) light(-1); }); },
      sq: t => { const k = Number(t.dataset.q), j = Number(t.dataset.i); if (picked[k] !== null) return; picked[k] = j; cue(j === s.questions[k].answer); answered(s.questions[k], j === s.questions[k].answer, 'story'); $('q' + k).classList.add('fxa'); $('q' + k).innerHTML = qBlock(k); },
      async play() {
        const b = $('playBtn');
        if (playing) { playing = false; A.stop(); light(-1); b.innerHTML = `${ICON.play} Play the story`; return; }
        playing = true; b.innerHTML = `${ICON.stop} Stop`;
        await A.speakAll(sents, { slow, onEach: i => { if (mine === alive) light(i); } });
        if (mine !== alive) return;
        playing = false; light(-1); b.innerHTML = `${ICON.play} Play it again`;
      },
    }, 'session');
  };

  SCREEN.pattern = () => {
    const day = EN.day(S.day), p = day.pattern, pr = p.predict;
    let guess = null, fr = null;
    const pred = () => `<h2>Predict first: ${esc(pr.q)}</h2><div class="opts side">${pr.options.map((o, k) => `<button type="button" class="pick${guess === null ? '' : k === pr.answer ? ' right' : k === guess ? ' wrong' : ''}" data-a="guess" data-i="${k}"${guess === null ? '' : ' disabled'}>${esc(o)}</button>`).join('')}</div><p class="small" aria-live="polite">${esc(guess === null ? 'Choose, then watch the blocks.' : guess === pr.answer ? pr.yes : pr.no)}</p>`;
    const known = knownNow().has(day.n), skipTo = S.screens.indexOf(S.screens.includes('use') ? 'use' : 'words');
    paint(`${sbar('Pattern')}
      ${known ? `<section class="card known" id="known"><h2>You know this</h2><p class="small">You got this pattern right in the first check. You may skip the lesson and the drills${S.screens.includes('use') ? '; the practice tasks still come next' : ''}.</p><div class="two"><button type="button" class="btn ghost" data-a="practiseKnown">Practise it anyway</button><button type="button" class="btn" data-a="skipKnown">Skip to ${S.screens.includes('use') ? 'practice' : 'the words'}</button></div></section>` : ''}
      <div><p class="kick">From the story: ${esc(p.from)}</p><h1>${esc(p.name)}</h1></div>
      <section class="card fix2"><span class="tg" style="color:var(--bad)">Many say</span><span class="strike">${esc(p.wrong)}</span><span class="tg" style="color:var(--good)">Say</span><b>${esc(p.right)}</b></section>
      <section class="card hl" id="pred">${pred()}</section>
      <section class="card" id="anim"></section>
      ${timeCard(p)}
      <section class="card"><h2>The pattern</h2><ol class="points">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ol></section>
      <button type="button" class="btn" data-a="next">Practise it · ${p.drills.length} drills</button>`, {
      next,
      skipKnown: () => { S.skipped = true; go(skipTo); },
      practiseKnown: () => { const k = $('known'); if (k) k.remove(); },
      guess: t => { if (guess !== null) return; guess = Number(t.dataset.i); cue(guess === pr.answer); answered(pr, guess === pr.answer, 'predict'); $('pred').classList.add('fxa'); $('pred').innerHTML = pred(); fr.show(pr.show); $('anim').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); },
    }, 'session');
    fr = EN.anim.frames($('anim'), p.anim);
    drawTime(p);
  };
  // The time line of a tense pattern (js/timelines.js), under the sentence blocks.
  const timeOf = p => (EN.TIMELINES && EN.TIMELINES[p.id]) || null;
  const timeCard = (p, bare) => (timeOf(p) ? `<section class="${bare ? '' : 'card '}tl-card"><div><p class="kick">When it happens</p><h2>On the time line</h2></div><div id="tline"></div><p class="small kick">Tap a tab to see each use; tap the picture to play it again.</p></section>` : '');
  const drawTime = p => { const t = timeOf(p), el = $('tline'); if (t && el) EN.anim.time(el, t); };
  // Patterns proved in the first check (note g.base): their days offer to skip the lesson and drills.
  const knownNow = () => { const g = diagOf(); return g && EN.DIAG ? EN.knownDays(EN.DIAG.errors, g.miss) : new Map(); };

  // Use it: the long tasks of the day (build, upgrade, role-play). A wrong build or upgrade joins the mistake bank.
  SCREEN.use = () => {
    const day = EN.day(S.day);
    paint(`${sbar('Use it')}<div><p class="kick">The pattern in real work sentences</p><h1>Put it to work</h1></div><div id="run"></div>`, {}, 'session');
    RUN = Runner($('run'), day.use, {
      label: 'Task', src: 'use',
      onItem: (it, ok) => { if (!ok && it.t !== 'role') { EN.bankAdd(P, it.id, today()); saveP(); } },
      onFlag: it => { EN.bankDrop(P, it.id); saveP(); },
      onEnd: next,
    });
  };

  SCREEN.drills = () => {
    const day = EN.day(S.day);
    S.right = 0; S.total = 0; S.missed = 0;
    paint(`${sbar('Drills')}<div id="run"></div><p class="small kick">A wrong answer comes back in your next review, until you get it right three times.</p>`, {}, 'session');
    RUN = Runner($('run'), day.pattern.drills, {
      label: 'Drill', src: 'drill', again: true,
      onItem: (it, ok) => { S.total++; if (ok) S.right++; else { S.missed++; EN.bankAdd(P, it.id, today()); saveP(); } saveCur(); },
      onFlag: it => { EN.bankDrop(P, it.id); saveP(); S.missed = Math.max(0, S.missed - 1); saveCur(); },
      onEnd: next,
    });
  };

  const NTH = ['first', 'second', 'third', 'fourth', 'fifth'];
  // The word class of a word ("noun and verb"), with each standard term explained in plain words on a tap.
  const posHtml = pos => {
    const label = String(pos || ''), bare = label.replace(/phrasal verb/g, ' ');
    const terms = Object.keys(EN.POS_HELP).filter(t => (t === 'phrasal verb' ? /phrasal verb/.test(label) : new RegExp(`\\b${t}\\b`).test(bare)));
    return terms.length ? `<details class="posd"><summary>${esc(label)}</summary>${terms.map(t => `<p class="small">${esc(EN.POS_HELP[t])}</p>`).join('')}</details>` : `<span class="kick">${esc(label)}</span>`;
  };
  // What the card must hold back until its quick check is answered, so that the answer is never already on show:
  // the strong part (a stress question), the "Watch out" pair (when the check asks for it), the first example.
  function cardHides(w) {
    const q = w.quiz; if (!q) return {};
    const ans = EN.answerText(q), text = JSON.stringify([q.q || '', q.wrong || '']);
    const stress = q.t === 'stress' || /\bstress|strong (part|at|on)|[A-Z]{2,}-[a-z]|[a-z]-[A-Z]{2,}/.test(text);
    const trap = EN.same(ans, w.trap.right) || (q.t === 'fix' && EN.same(q.wrong, w.trap.wrong)) || (q.t === 'choose' && q.options.some(o => EN.same(o, w.trap.wrong)));
    const ex = EN.same(ans, w.ex[0]) && w.ex[1] && !EN.same(ans, w.ex[1]) ? 1 : 0;
    return { stress, trap, ex };
  }
  // quiz: true in a session, where the quick check follows the card.
  const wordHtml = (w, quiz) => { const h = quiz ? cardHides(w) : {}, ex = h.ex || 0; return `<section class="card wd">
      <div class="rowx"><div class="grow"><h1>${esc(w.w)}</h1>${posHtml(w.pos)}</div><button type="button" class="round" data-a="hearWord" data-w="${esc(w.id)}" aria-label="Hear the word">${ICON.play}</button></div>
      <div class="rowx${h.stress ? ' later' : ''}"><span data-beats="${esc(w.id)}"></span><span class="kick">strong on the ${NTH[w.stress]} part</span></div>
      <p>${esc(w.means)}</p>
      <div class="rowx"><div class="exbox grow">${esc(w.ex[ex])}</div><button type="button" class="round line" data-a="hearEx" data-w="${esc(w.id)}" data-x="${ex}" aria-label="Hear the example">${ICON.play}</button></div>
      <div><span class="kick">Goes with</span><div class="withs">${w.with.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>
      <div class="trap${h.trap ? ' later' : ''}"><b class="small">Watch out</b><span class="strike">${esc(w.trap.wrong)}</span><b>${esc(w.trap.right)}</b><span class="small">${esc(w.trap.note)}</span></div>
    </section>`; };
  const BEATS = {};
  const wordActs = {
    hearWord: t => { const w = EN.word(t.dataset.w); A.speak(w.w, { model: true }); if (BEATS[w.id]) BEATS[w.id].pulse(); },
    hearEx: t => A.speak(EN.word(t.dataset.w).ex[Number(t.dataset.x) || 0]),
  };
  const drawBeats = () => view.querySelectorAll('[data-beats]').forEach(n => { const w = EN.word(n.dataset.beats); BEATS[w.id] = EN.anim.beats(n, w.syl, w.stress); });
  SCREEN.words = () => wordCard(0);
  function wordCard(k) {
    const day = EN.day(S.day), w = day.words[k], more = k + 1 < day.words.length;
    paint(`${sbar(`Word ${k + 1} of ${day.words.length}`)}<p class="kick">From the story. You know the word; now own how it is said and used.</p>${wordHtml(w, true)}<div id="run"></div>`, Object.assign({}, wordActs), 'session');
    partFill(k / day.words.length);
    drawBeats();
    RUN = Runner($('run'), [w.quiz], { label: 'Quick check', src: 'word', bare: true, endLabel: more ? 'Next word' : 'Continue', onItem: () => view.querySelectorAll('.wd .later').forEach(n => n.classList.add('shown')), onEnd: () => (more ? wordCard(k + 1) : next()) });
    window.scrollTo(0, 0);
  }

  SCREEN.sound = () => {
    const day = EN.day(S.day), so = day.sound, def = so.def;
    const practise = () => { RUN = Runner($('run'), so.pairs.concat(so.say || []), {
      label: 'Sound', src: 'sound', endLabel: 'Now read the story aloud',
      onItem: (it, ok) => { if (!ok) { EN.bankAdd(P, it.id, today()); saveP(); } },
      onEnd: next,
    }); };
    if (def.kind === 'line') {
      const tn = {};
      paint(`${sbar('Sound')}
        <div><p class="kick">The sound</p><h1>${esc(def.lead)}</h1></div>
        <section class="card"><b>${esc(def.how)}</b><p class="small kick">${esc(def.feel)}</p>
          <div class="lst">${def.lines.map((x, i) => `<div><button type="button" class="round line" data-a="sl" data-i="${i}" aria-label="Hear the line">${ICON.play}</button><span class="grow"><span data-tl="${i}"></span>${x.note ? `<span class="small kick" style="display:block">${esc(x.note)}</span>` : ''}</span></div>`).join('')}</div>
          <p class="small kick">Bold words are strong; small grey words are quick; a bar is a short pause; the arrow shows where the voice goes at the end. The machine voice is only a rough guide to the tune: trust the marks, record yourself and compare.</p></section>
        <p class="small">${esc(so.tip)}</p>
        <div id="run"></div>`, { sl: t => { const i = t.dataset.i; A.speak(def.lines[Number(i)].text, { model: true }); if (tn[i]) tn[i].pulse(); } }, 'session');
      view.querySelectorAll('[data-tl]').forEach(n => { const x = def.lines[Number(n.dataset.tl)]; tn[n.dataset.tl] = EN.anim.line(n, x.text, x.end); });
      practise();
      return;
    }
    if (def.kind === 'stress') {
      const bt = {};
      paint(`${sbar('Sound')}
        <div><p class="kick">The sound</p><h1>${esc(def.lead)}</h1></div>
        <section class="card"><b>${esc(def.how)}</b><p class="small kick">${esc(def.feel)}</p>
          <div class="lst">${def.words.map((x, i) => `<div><button type="button" class="round line" data-a="sw" data-i="${i}" aria-label="Hear ${esc(x.w)}">${ICON.play}</button><span class="grow" data-sb="${i}"></span></div>`).join('')}</div></section>
        <p class="small">${esc(so.tip)}</p>
        <div id="run"></div>`, { sw: t => { const i = t.dataset.i; A.speak(def.words[Number(i)].w, { model: true }); if (bt[i]) bt[i].pulse(); } }, 'session');
      view.querySelectorAll('[data-sb]').forEach(n => { const x = def.words[Number(n.dataset.sb)]; bt[n.dataset.sb] = EN.anim.beats(n, x.syl, x.stress); });
      practise();
      return;
    }
    let side = 'a', mirror = false;
    const set = x => {
      side = x; EN.anim.mouth($('mouth'), def[x].mouth);
      $('how').textContent = def[x].how; $('feel').textContent = `Feel it: ${def[x].feel}`; $('exw').textContent = def[x].words.join(' · ');
      view.querySelectorAll('[data-a="side"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.s === x)));
    };
    paint(`${sbar('Sound')}
      <div><p class="kick">The sound</p><h1>${esc(def.lead)}</h1></div>
      <section class="card">
        <div class="two">${['a', 'b'].map(x => `<button type="button" class="pick" data-a="side" data-s="${x}" aria-pressed="false">${esc(def[x].label)}</button>`).join('')}</div>
        <div class="mouthbox"><div id="mouth"></div><div><b id="how"></b><div class="small kick" id="feel"></div></div></div>
        <div class="rowx"><button type="button" class="round line" data-a="hearWords" aria-label="Hear the example words">${ICON.play}</button><span class="mono grow" id="exw"></span></div>
        <button type="button" class="btn ghost" data-a="mirror" id="mirBtn">Open the mirror and watch your lips</button><div id="mir"></div>
      </section>
      <p class="small">${esc(so.tip)}</p>
      <div id="run"></div>`, {
      side: t => set(t.dataset.s),
      hearWords: () => A.speakAll(def[side].words, { model: true, slow: true }),
      async mirror() {
        if (mirror) { A.mirrorOff(); mirror = false; $('mir').innerHTML = ''; $('mirBtn').textContent = 'Open the mirror and watch your lips'; return; }
        $('mir').innerHTML = '<video class="mirror" playsinline muted></video>';
        try { await A.mirrorOn($('mir').querySelector('video')); mirror = true; $('mirBtn').textContent = 'Close the mirror'; }
        catch (e) { $('mir').innerHTML = '<p class="msg bad">The camera is blocked or missing. A real mirror works just as well.</p>'; }
      },
    }, 'session');
    set('a');
    practise();
  };

  SCREEN.read = () => {
    const day = EN.day(S.day);
    paint(`${sbar('Read aloud')}<div><h1>${S.kind === 'check' || S.kind === 'short' ? `Read lesson ${day.n} again` : 'Read the story aloud'}</h1><p class="kick">${S.kind === 'check' ? 'The first paragraph of the unit. It should feel easier now. ' : S.kind === 'short' ? 'You know this story. Aim for a smoother reading than last time. ' : ''}Pause briefly at <b style="color:var(--p2)">|</b>, longer at <b style="color:var(--p2)">||</b>. Say the <b style="color:var(--ink)">bold</b> words stronger.</p></div><div id="tool"></div><button type="button" class="btn ghost" data-a="next" id="readNext">Skip</button>`, { next }, 'session');
    readTool($('tool'), day.story, `${day.id}.read`, { unit: EN.dayKey(day.n), onTake: r => { S.ra = r; saveCur(); const b = $('readNext'); if (b) { b.className = 'btn'; b.textContent = 'Continue'; } } });
  };

  /* ---------------- writing ---------------- */
  // A machine checks the shape (sentences, capitals, the day's pattern); the learner compares the rest with a model.
  // The text is saved as the note <unit> (t.d003 for a day, t.c01 for a checkpoint piece).
  function writeTool(host, task, unit, o) {
    o = o || {};
    const mine = alive;
    let res = null;
    const draw = () => {
      if (mine !== alive) return;
      const box = $('wtext'), v = box ? box.value : noteOf(unit);
      host.innerHTML = `<section class="card"><b>${esc(task.ask)}</b>
          <textarea class="inp wide" id="wtext" rows="6" data-wunit="${esc(unit)}" placeholder="Write here, in your own words and with your own facts." ${NOFIX}>${esc(v)}</textarea>
          <button type="button" class="btn${res && res.ok ? ' ghost' : ''}" data-a="wCheck">Check my writing</button>
          ${res ? `<div class="wchk">${res.checks.map(c => `<div class="${c.ok ? 'y' : 'n'}"><b>${c.ok ? 'Yes' : 'Not yet'}</b><span>${esc(c.text)}</span></div>`).join('')}</div>
          <p class="small kick">${res.ok ? 'The shape is right. A machine cannot judge every word, so compare yours with the model answer below.' : 'Change the lines marked "Not yet", then check again.'}</p>` : '<p class="small kick">Your text is saved as you type.</p>'}
        </section>
        ${res ? `<details class="more"><summary>See a model answer</summary><div><p>${esc(task.model)}</p><p class="small kick">Your facts will be different. Compare the small words (a, an, the) and the verb endings.</p></div></details>` : ''}`;
    };
    Object.assign(ACT, {
      wCheck() {
        const v = $('wtext').value.trim(); if (!v) return;
        setNote(unit, v.slice(0, 4000)); res = EN.checkWriting(task, v);
        logIt({ slug: unit, k: 'write', n: res.words, ok: res.ok });
        draw(); if (o.onCheck) o.onCheck(res);
      },
    });
    draw();
  }
  let writeTimer = null;
  document.addEventListener('input', e => { const t = e.target.closest('[data-wunit]'); if (!t) return; clearTimeout(writeTimer); writeTimer = setTimeout(() => setNote(t.dataset.wunit, t.value.trim().slice(0, 4000)), 900); });
  const writeScreen = (label, kick, task, unit) => {
    paint(`${sbar(label)}<div><p class="kick">${esc(kick)}</p><h1>${esc(task.title)}</h1></div><div id="wtool"></div><button type="button" class="btn ghost" data-a="next" id="wNext">Skip</button>`, { next }, 'session');
    writeTool($('wtool'), task, unit, { onCheck: r => { const b = $('wNext'); if (!b) return; b.className = r.ok ? 'btn' : 'btn ghost'; b.textContent = r.ok ? 'Continue' : 'Continue anyway'; } });
  };
  SCREEN.write = () => { const day = EN.day(S.day); writeScreen('Write', 'Write it first. Then you will say it.', day.write, 't.' + day.id); };
  SCREEN.cwrite = () => writeScreen('Write', 'One longer piece for the unit', EN.WEEKS[S.week].check.piece, 't.c' + String(S.week).padStart(2, '0'));

  /* ---------------- the checkpoint (day 7) and the first check ---------------- */
  const wrongInTest = it => { if (it.src === 'word') { EN.wordResult(P, it.id.split('.')[1], false, today()); } else EN.bankAdd(P, it.id, today()); saveP(); };
  SCREEN.ctest = () => {
    const W = EN.WEEKS[S.week];
    S.right = 0; S.total = 0;
    paint(`${sbar('Unit test')}<div><p class="kick">Unit ${W.n} test</p><h1>The whole unit, mixed</h1></div><div id="run"></div><p class="small kick">Nothing here is new. A wrong answer comes back in your reviews.</p>`, {}, 'session');
    RUN = Runner($('run'), EN.checkItems(W), {
      label: 'Question', src: 'check',
      onItem: (it, ok) => { S.total++; if (ok) S.right++; else wrongInTest(it); saveCur(); },
      onFlag: it => { if (it.src !== 'word') { EN.bankDrop(P, it.id); saveP(); } },
      onEnd: next,
    });
  };
  const DG = () => EN.DIAG;
  const dgItems = () => DG().errors.concat(DG().words, DG().sounds, DG().stress);
  SCREEN.dtest = () => {
    S.dg = {};
    paint(`${sbar('First check')}<div><p class="kick">Answer fast and do not look anything up. Your answers are not marked here: you see the result at the end.</p></div><div id="run"></div>`, {}, 'session');
    RUN = Runner($('run'), dgItems(), { label: 'Question', src: 'diag', quick: true, onItem: (it, ok) => { S.dg[it.id] = ok; saveCur(); }, onEnd: next });
  };
  SCREEN.dread = () => {
    paint(`${sbar('Read aloud')}<div><h1>Read this aloud, once</h1><p class="kick">No practice first: this is your "before" recording. Pause briefly at <b style="color:var(--p2)">|</b>, longer at <b style="color:var(--p2)">||</b>. Say the <b style="color:var(--ink)">bold</b> words stronger.</p></div><div id="tool"></div><button type="button" class="btn ghost" data-a="next" id="readNext">Skip the recording</button>`, { next }, 'session');
    readTool($('tool'), DG().story, 'g0.read', { plain: true, unit: 'g.base', onTake: r => { S.ra = r; saveCur(); const b = $('readNext'); if (b) { b.className = 'btn'; b.textContent = 'See my result'; } } });
  };
  // The saved result of the first check: note g.base, as JSON.
  const diagOf = () => { try { return JSON.parse(noteOf('g.base') || 'null'); } catch (e) { return null; } };
  const diagWatch = () => new Set(((diagOf() || {}).miss || []).map(id => { const it = getItem(id); return it && it.p ? it.p.join('-') : ''; }).filter(Boolean));
  // part: 'tiles' (the four scores), 'detail' (what to watch), or both.
  function diagHtml(g, part) {
    const miss = (g.miss || []).map(getItem).filter(Boolean), pats = miss.filter(it => it.p), snd = [...new Set(miss.filter(it => it.name).map(it => it.name))];
    const tile = (a, label) => `<div class="tl"><b>${a[0]} of ${a[1]}</b><span>${label}</span></div>`;
    const tiles = `<div class="tiles c2">${tile(g.e, 'sentence patterns right')}${tile(g.w, 'work words right')}${tile(g.s, 'sounds heard right')}${tile(g.t, 'strong parts found')}</div>`;
    if (part === 'tiles') return tiles;
    return `${part === 'detail' ? '' : tiles}
      ${pats.length ? `<section class="card" style="gap:0"><h2>Patterns to watch</h2><div class="lst">${pats.map(it => { const w = PLAN.WEEKS[it.p[0] - 1], n = PLAN.dayOf(w.n, it.p[1] * 2 + 1); return `<a href="#day/${n}"><div class="grow"><b>${esc(it.options[it.answer])}</b><div class="small kick">Lesson ${n} · ${esc(w.patterns[it.p[1]])}</div></div><span class="chev">${UI.chev}</span></a>`; }).join('')}</div><p class="small kick" style="padding-top:8px">These are marked "watch" on the Grammar page. Each one has its own lesson.</p></section>` : '<p class="msg good">You missed no sentence pattern. The course will still make them come out right when you speak, which is harder.</p>'}
      ${snd.length ? `<section class="card"><h2>Sounds to watch</h2><div class="withs">${snd.map(x => `<span>${esc(x)}</span>`).join('')}</div><p class="small kick">Heard through your device's voice. If the voice itself was unclear, try once more with earphones.</p></section>` : ''}`;
  }

  SCREEN.speak = () => {
    const day = EN.day(S.day), sp = day.speak, mine = alive + 1;
    let rec = false, take = null, msg = '';
    const frames = () => `<div class="frames">${sp.frames.map(line => `<div class="fl">${line.map(x => typeof x === 'string' ? (x.trim() ? `<span>${esc(x.trim())}</span>` : '')
      : x.pick ? `<select data-slot="${esc(x.pick)}" aria-label="Choose">${x.options.map(o => `<option${noteOf('l.' + x.pick) === o ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`
      : `<input class="inp" data-slot="${esc(x.slot)}" size="${x.w || 10}" placeholder="${esc(x.ph)}" aria-label="${esc(x.ph)}" value="${esc(noteOf('l.' + x.slot))}" autocomplete="off">`).join('')}</div>`).join('')}</div>`;
    const asks = () => `<div class="lst">${sp.ask.map((q, k) => `<div><button type="button" class="round line" data-a="ask" data-i="${k}" aria-label="Hear the question">${ICON.play}</button><div class="grow"><b>${esc(q.q)}</b><div class="small kick">${esc(q.yes)} / ${esc(q.no)}</div></div></div>`).join('')}</div>`;
    const recRow = () => `<button type="button" class="round big${rec ? ' rec' : ''}" data-a="rec" aria-label="${rec ? 'Stop recording' : 'Start recording'}"${A.canRecord ? '' : ' disabled'}>${rec ? ICON.stop : ICON.mic}</button>
      <div class="grow"><b>${esc(rec ? 'Recording. Tap to stop.' : take ? `Recorded: ${Math.round(take.secs)} seconds` : 'Say it without reading')}</b><div class="small kick">${esc(msg || (rec ? 'Slow down. Pause after each sentence.' : take ? 'Listen to it, then tick what you did.' : `About ${sp.secs} seconds. Look away from the screen.`))}</div></div>
      ${take && !rec ? `<button type="button" class="btn ghost" data-a="playback">Play</button>` : ''}`;
    paint(`${sbar('Speak')}
      <div><p class="kick">${esc(sp.intro)}</p><h1>${esc(sp.title)}</h1></div>
      <section class="card">${sp.frames ? `<div class="between"><b>Fill in your own facts</b><span class="kick">saved for later lessons</span></div>${frames()}` : asks()}</section>
      <section class="rowx" id="recrow">${recRow()}</section>
      <section class="card" style="gap:0"><span class="kick">Listen to your recording, then tick what you did</span>${sp.checklist.map(c => `<label class="ck"><input type="checkbox"><span>${esc(c)}</span></label>`).join('')}</section>
      <details class="more"><summary>Hear a model answer</summary><div class="rowx"><button type="button" class="round line" data-a="model" aria-label="Hear the model answer">${ICON.play}</button><span class="grow">${esc(sp.model)}</span></div></details>
      <button type="button" class="btn good" data-a="next">${S.kind === 'full' ? `Finish lesson ${day.n}` : 'Finish'}</button>`, {
      next,
      ask: t => A.speak(sp.ask[Number(t.dataset.i)].q),
      model: () => A.speak(sp.model),
      playback: () => { if (take) A.play(take.blob); },
      async rec() {
        if (rec) {
          rec = false; const tk = await A.recStop(); if (mine !== alive) return;
          if (tk) { take = tk; A.saveTake(`${day.id}.speak`, tk.blob, { secs: Math.round(tk.secs) }); logIt({ slug: EN.dayKey(day.n), k: 'speak', secs: Math.round(tk.secs) }); }
        } else {
          try { await A.recStart(); rec = true; msg = ''; } catch (e) { msg = e.message; }
          if (mine !== alive) { A.recCancel(); return; }
        }
        $('recrow').innerHTML = recRow();
      },
    }, 'session');
  };
  // My lines: whatever is typed into a frame is kept, here and on the More page.
  const lineTimers = {};
  const saveLine = t => { clearTimeout(lineTimers[t.dataset.slot]); if (noteOf('l.' + t.dataset.slot) !== t.value.trim()) setNote('l.' + t.dataset.slot, t.value.trim()); };
  document.addEventListener('input', e => { const t = e.target.closest('[data-slot]'); if (!t) return; clearTimeout(lineTimers[t.dataset.slot]); lineTimers[t.dataset.slot] = setTimeout(() => saveLine(t), 600); });
  document.addEventListener('change', e => { const t = e.target.closest('[data-slot]'); if (t) saveLine(t); });

  SCREEN.done = () => {
    const day = EN.day(S.day), mins = Math.min(90, Math.max(1, Math.round((S.spent || 0) / 60000)));
    const first = !S.closed;
    if (first) {
      if (S.kind === 'full') {
        EN.finishDay(P, day, today(), Object.assign({ t: mins, k: [S.right, S.total] }, S.ra ? { ra: S.ra } : {}, S.skipped ? { sk: true } : {})); saveP();
        logIt({ slug: EN.dayKey(day.n), k: 'day', mins });
      } else if (S.kind === 'check') {
        P[EN.checkKey(S.week)] = { s: true, d: today(), r: true, v: 0, n: null, t: mins, k: [S.right, S.total] }; saveP();
        logIt({ slug: EN.checkKey(S.week), k: 'check', mins, right: S.right, total: S.total });
      } else if (S.kind === 'diag') {
        const part = list => [list.filter(it => S.dg[it.id]).length, list.length];
        setNote('g.base', JSON.stringify({ d: today(), e: part(DG().errors), w: part(DG().words), s: part(DG().sounds), t: part(DG().stress), miss: dgItems().filter(it => !S.dg[it.id]).map(it => it.id), ra: S.ra }));
        logIt({ slug: 'g.base', k: 'diag', mins });
      } else logIt({ slug: S.kind === 'rev' ? 'rev' : EN.dayKey(day.n), k: S.kind === 'rev' ? 'review' : S.kind, mins, right: S.right, total: S.total });
      S.closed = true; saveCur();
    }
    if (!keepsOther() && S.kind !== 'rev') try { localStorage.removeItem(CUR); } catch (e) { /* nothing to remove */ }
    const ra = S.ra, waiting = dueCount();
    const full = S.kind === 'full', isCheck = S.kind === 'check', isDiag = S.kind === 'diag', isRev = S.kind === 'rev';
    const head = full ? [`Unit ${day.week} · lesson ${day.n} of ${EN.TOTAL_DAYS}`, `Lesson ${day.n} done`] : isCheck ? [`Unit ${S.week} · ${PLAN.WEEKS[S.week - 1].situation}`, `Unit ${S.week} test done`] : isDiag ? ['The first check', 'Your starting point'] : isRev ? ['Review', 'Review done'] : ['10-minute session', 'Done'];
    const tile = (big, small) => `<div class="tl"><b>${esc(String(big))}</b><span>${esc(small)}</span></div>`;
    const tiles = [
      isCheck ? tile(`${S.right} of ${S.total}`, 'right in the unit test') : '',
      full ? tile(`${S.right} of ${S.total}`, 'drills right the first time') : '',
      isRev || S.kind === 'short' ? (S.total ? tile(`${S.right} of ${S.total}`, 'right') : '') : '',
      ra && ra.wpm ? tile(ra.u === null ? '-' : ra.u + '%', 'of your reading understood by a machine') + tile(ra.wpm, 'words a minute') : '',
      full ? tile(day.words.length, 'new words to review') : '',
      tile(`${mins} min`, 'this session'),
    ].filter(Boolean);
    // One clear next step near the top: what comes next, and one button. The detail follows below it.
    const nx = nextThing(true), nxi = nx ? thingInfo(nx) : null;
    const nxHtml = isRev && waiting ? `<button type="button" class="btn" data-a="more">Review ${Math.min(REV_RUN, waiting)} more · ${waiting} due</button>`
      : nx ? `${nxi && nx.k !== 'end' ? `<section class="upnext"><p class="kick">Up next</p><b>${esc(nxi.title)}</b></section>` : ''}${nextBtn(nx, true)}` : '';
    const missed = full ? S.total - S.right : 0;
    paint(`<div class="donehero">${UI.check}<p class="kick" style="color:#fff;opacity:.9">${esc(head[0])}</p><h2>${esc(head[1])}</h2></div>
      ${isDiag ? diagHtml(diagOf() || { e: [0, 0], w: [0, 0], s: [0, 0], t: [0, 0], miss: [] }, 'tiles') : `<div class="tiles${tiles.length === 4 || tiles.length === 2 ? ' c2' : ''}">${tiles.join('')}</div>`}
      ${full ? `<p class="small kick">${missed ? `${plural(missed, 'drill')} you missed ${missed === 1 ? 'comes' : 'come'} back in your reviews. ` : ''}Say the paragraph once more later, from memory if you can.</p>` : ''}
      ${isRev && !waiting ? '<p class="msg good">Nothing else is due. Each answer moved its word or mistake to its next review date.</p>' : ''}
      ${nxHtml}
      <a class="btn ghost" href="#home">Stop here</a>
      ${isDiag ? diagHtml(diagOf() || { e: [0, 0], w: [0, 0], s: [0, 0], t: [0, 0], miss: [] }, 'detail') : ''}`, Object.assign({ more: () => startReview() }, seqActs()), 'session');
    if (first && (full || isCheck)) celebrate();
  };

  /* ---------------- the pages ---------------- */
  const TABS = () => [...(simple() ? [['home', 'Home', ICON.home]] : []), ['library', 'Library', UI.library], ['practice', 'Practice', UI.practice], ['progress', 'Progress', ICON.progress]];
  const tabs = cur => { document.body.toggleAttribute('data-simple', simple()); $('tabs').innerHTML = TABS().map(([h, name, icon]) => `<a href="#${h}"${h === cur ? ' aria-current="page"' : ''}>${icon}${name}</a>`).join(''); };
  const talkDone = id => Boolean(noteOf('r.' + id));

  /* ---------------- one sequence: Lesson N of 144 in 24 units ----------------
     A unit is six lessons, then its unit test, then (after units 8, 16 and 24) a voice diary take, then its talk and its
     mission. "Continue" opens the next unfinished thing: a half-done session first, else the first unfinished lesson,
     unless the unit before it has just been finished and part of its end is still open. Ends of older units do not
     block: they wait, open, in the Lessons list. Skipping one is saved as sk.<what> in english.p (sk.c03 a unit test,
     sk.t03 a talk, sk.m03 a mission, sk.v8 a diary take, sk.diag the first check). Nothing is ever "missed". */
  const pad2 = n => String(n).padStart(2, '0');
  const unitOf = n => Math.ceil(n / 6);
  const skipped = k => Boolean(P['sk.' + k] && P['sk.' + k].s);
  const skip = k => { P['sk.' + k] = { s: true, d: today(), r: true, v: 0, n: null }; saveP(); };
  const testDone = w => Boolean(P[EN.checkKey(w)] && P[EN.checkKey(w)].s);
  const unitLessonsDone = w => [1, 2, 3, 4, 5, 6].every(d => EN.isDayDone(P, PLAN.dayOf(w, d)));
  const talkOfUnit = w => PLAN.TALKS.find(t => t.week === w) || null;
  const talkName = t => (t.id === 'base' ? 'The first talk' : `Unit ${t.week} talk`);
  // The end of unit w, in order, each { k, w, id, done, skip }.
  function unitEnd(w) {
    const out = [{ k: 'test', w, done: testDone(w), skip: skipped('c' + pad2(w)) }];
    const dp = [8, 16, 24].includes(w) && CF() ? diaryPts().find(x => x.week === w) : null;
    if (dp) out.push({ k: 'diary', w, id: dp.id, done: Boolean(diaryOf(dp.id)), skip: skipped(dp.id) });
    const t = talkOfUnit(w); if (t) out.push({ k: 'talk', w, id: t.id, done: talkDone(t.id), skip: skipped('t' + pad2(w)) });
    if (missionOf(w)) out.push({ k: 'mission', w, done: Boolean(missionNote(w)), skip: skipped('m' + pad2(w)) });
    return out;
  }
  function nextThing(noResume) {
    const cur = !noResume && resumable();
    if (cur && (LESSONS || cur.kind === 'rev' || cur.kind === 'diag')) return { k: 'resume', cur };
    if (!LESSONS) { const b = BOOKS().find(x => x.id === 'speaking'), u = b && nextUnit(b); return u ? { k: 'unit', b, u } : { k: 'end' }; }
    const n = EN.currentDay(P);
    if (n === 1 && !EN.isDayDone(P, 1)) {
      if (EN.DIAG && !diagOf() && !skipped('diag')) return { k: 'diag' };
      if (CF() && !diaryOf('v0') && !skipped('v0')) return { k: 'diary', id: 'v0', w: 0 };
    }
    const prev = n === null ? 24 : n > 1 && (n - 1) % 6 === 0 ? unitOf(n) - 1 : 0;
    if (prev && unitLessonsDone(prev)) { const e = unitEnd(prev).find(x => !x.done && !x.skip); if (e) return e; }
    return n ? { k: 'lesson', n } : { k: 'end' };
  }
  const SKIP_KEY = x => (x.k === 'test' ? 'c' + pad2(x.w) : x.k === 'talk' ? 't' + pad2(x.w) : x.k === 'mission' ? 'm' + pad2(x.w) : x.k === 'diary' ? x.id : x.k === 'diag' ? 'diag' : '');
  // What a next thing is called, and how long it takes.
  function thingInfo(x) {
    if (x.k === 'resume') {
      const c = x.cur, d = EN.day(c.day), part = [...new Set(c.screens.filter(y => y !== 'done').map(y => SEG[y]))], at = part.indexOf(SEG[c.screens[c.i]]) + 1;
      const t = c.kind === 'full' ? `Lesson ${d.n}: ${d.title}` : c.kind === 'check' ? `Unit ${c.week} test` : c.kind === 'diag' ? 'The first check' : c.kind === 'rev' ? 'Review' : c.kind === 'short' ? '10-minute session' : 'Reviews';
      return { kick: c.kind === 'full' ? `Unit ${d.week} · ${PLAN.WEEKS[d.week - 1].situation}` : c.kind === 'check' ? `Unit ${c.week} · ${PLAN.WEEKS[c.week - 1].situation}` : 'Picked up again', title: t, sub: `Half done: part ${at} of ${part.length}. Pick up where you stopped.`, c: 'lesson' };
    }
    if (x.k === 'unit') { const all = bUnits(x.b); return { kick: `Speaking · ${all.filter(uDone).length} of ${all.length} units done`, title: x.u.title, sub: CAN[x.u.id] ? CAN[x.u.id] + '.' : x.u.goal, c: 'speaking', mins: 10 }; }
    if (x.k === 'lesson') { const d = EN.day(x.n); return { kick: `Unit ${d.week} · ${PLAN.WEEKS[d.week - 1].situation}`, title: `Lesson ${x.n}: ${d.title}`, sub: `About ${Math.round(EN.dayTime(d, warmNow().length).total / 60)} minutes · You learn: ${d.pattern.short || d.pattern.name}`, c: 'lesson', mins: Math.round(EN.dayTime(d, warmNow().length).total / 60) }; }
    if (x.k === 'test') return { kick: `Unit ${x.w} · ${PLAN.WEEKS[x.w - 1].situation}`, title: `Unit ${x.w} test`, sub: 'About 20 minutes: a mixed test of the unit, its first paragraph again, one longer piece of writing', c: 'lesson', mins: 20 };
    if (x.k === 'talk') { const t = PLAN.TALKS.find(y => y.id === x.id); return { kick: `Unit ${x.w} · after the test`, title: `${talkName(t)}: ${PLAN.WEEKS[x.w - 1].situation.replace(/^Stage review: /, '')}`, sub: '10 minutes of real talk with ChatGPT or Claude, then paste its report here', c: 'talk', mins: 10 }; }
    if (x.k === 'mission') { const m = missionOf(x.w); return { kick: `Unit ${x.w} · one real task`, title: `Unit ${x.w} mission: ${m.title}`, sub: 'Do it at work or with a friend, whenever you can. Then write one line on how it went.', c: 'mission' }; }
    if (x.k === 'diary') { const pt = diaryPts().find(y => y.id === x.id); return { kick: 'Voice diary', title: x.id === 'v0' ? 'Your voice diary: the starting point' : `Voice diary: ${pt.name.toLowerCase()}`, sub: 'One minute: "Tell me about yourself and your work". Later takes play side by side with this one.', c: 'diary', mins: 3 }; }
    if (x.k === 'diag') return { kick: 'Before lesson 1', title: 'The first check', sub: 'About 12 minutes: 42 quick questions and one paragraph read aloud. It shows where you start.', c: 'lesson', mins: 12 };
    if (!LESSONS) return { kick: 'All the Speaking units are done', title: 'Well done', sub: 'Keep your reviews going, and try the mock interview.', c: 'speaking' };
    return { kick: 'All 144 lessons are done', title: 'The course is finished', sub: 'Keep your reviews going, and use the mock interview before a real one.', c: 'lesson' };
  }
  // The button that opens a next thing (Continue on Home, "Next" on a done screen).
  // Its label says what the tap does; the title is shown above it (on the hero, or as "Up next").
  const startLabel = x => (x.k === 'resume' ? 'Continue where you stopped' : x.k === 'lesson' ? `Start lesson ${x.n}` : x.k === 'test' ? `Start the unit ${x.w} test` : x.k === 'diag' ? 'Start the first check'
    : x.k === 'diary' ? 'Record your voice diary' : x.k === 'talk' ? 'Open the talk' : x.k === 'mission' ? 'See the mission' : 'Start');
  function nextBtn(x, pre) {
    const i = thingInfo(x), label = `${startLabel(x)}${pre && i.mins ? ` · ${i.mins} min` : ''}`;
    if (x.k === 'talk') return `<a class="btn" href="#talk/${x.id}">${esc(label)}</a>`;
    if (x.k === 'mission') return `<a class="btn" href="#mission/${x.w}">${esc(label)}</a>`;
    if (x.k === 'diary') return `<a class="btn" href="#diary/${x.id}">${esc(label)}</a>`;
    if (x.k === 'unit') return `<a class="btn" href="#unit/${x.u.id}">${esc(label)}</a>`;
    if (x.k === 'end') return `<a class="btn" href="#practice">${esc(pre ? 'Go to your reviews' : 'Open Practice')}</a>`;
    return `<button type="button" class="btn" data-a="go" data-k="${x.k}"${x.n ? ` data-n="${x.n}"` : ''}${x.w ? ` data-w="${x.w}"` : ''}>${esc(label)}</button>`;
  }
  const resumeCur = c => { S = c; S.at = Date.now(); if (location.hash === '#s') route(); else location.hash = '#s'; };
  const seqActs = () => ({
    go: t => {
      const k = t.dataset.k;
      if (k === 'resume') { const c = resumable(); if (c) resumeCur(c); else route(); return; }
      if (k === 'lesson') startSession(Number(t.dataset.n), 'full');
      else if (k === 'test') { const w = Number(t.dataset.w); startSession(PLAN.dayOf(w, 1), 'check', w); }
      else if (k === 'diag') startSession(1, 'diag');
    },
    skipThing: t => { const k = t.dataset.s; skip(k); toast(k === 'diag' ? 'Skipped. Take it any time from Progress.' : /^v\d/.test(k) ? 'Skipped. Record it any time from Practice.' : 'Skipped. It stays open in the Lessons list.'); route(); },
  });

  /* ---------------- The grammar course (content/english/grammar, built into js/grammar.js) ----------------
     #grammar                the index: one next step, the gap check, the path, every topic with its state
     #grammar/t/<id>         a topic as one read: the idea, a picture, the form, the rules, comparisons, how it sounds,
                             common mistakes, then practice, the learner's own task, links and the next topic
     #grammar/t/<id>/p       its practice on a screen of its own: about ten questions a run, in stage order
     #grammar/t/<id>/m<n>    the topic, opened at common mistake n (search leads here); /task opens it at "Now you"
     #grammar/check          "Find your gaps": one or two questions a topic; /check/<level> runs a part
     #grammar/sheet          every topic's one-line rule and form table, to print
     #grammar/terms          the grammar words, each explained
     #grammar/g/<n>          a mixed review of group n (best score hr.g<n>);  #grammar/mix  15 mixed questions
     #grammar/d/<lesson>     a lesson's sentence pattern;  #grammar/d/<lesson>/p  its drills
     Saved in english.p: h.<id> = { s: practised, a: one mark per practice item, k: [right, items], tk: tasks done, sd: steps done }
     (the rules are in engine.js, "the grammar course"); a wrong answer is the mistake x.gr.<id>.NN. In english.notes:
     g.gram, the result of the gap check, { d, k: { topic: 1 known | 0 to study }, p: { level: date } }; ht.<id>.<n>, a
     written task. On this device only: english.gap, a gap check in progress. */
  const GR = () => EN.GRAMMAR || { groups: [], terms: {} };
  const TOPICS = () => GR().groups.flatMap(g => g.topics);
  const topicOf = id => TOPICS().find(t => t.id === id) || null;
  const groupOf = t => GR().groups.find(g => g.topics.includes(t)) || null;
  const gName = g => (g ? g.name.replace(/^\d+\. /, '') : '');
  const PLAIN = { present: 'Present simple', ask: 'Questions', doing: 'Present continuous', past: 'Past simple', future: 'Future', 'a-the': 'a, an, the', 'have-done': 'Present perfect', requests: 'Polite requests' };
  const tName = t => (A.settings().simple && PLAIN[t.id]) || t.name || t.title;
  const LEVEL = { core: ['Core', 'every working day'], next: ['Next', 'builds on the core'], polish: ['Polish', 'senior speech and writing'] };
  const lvOf = t => (t.v === 2 && LEVEL[t.level] ? t.level : null);
  const gStat = t => EN.grStatus(P, t, today());
  const gapOf = () => { const g = json(noteOf('g.gram')); return g && g.k && typeof g.k === 'object' ? g : null; };
  const gKnown = t => { const g = gapOf(); return Boolean(g && g.k[t.id] === 1); };
  const gGap = t => { const g = gapOf(); return Boolean(g && g.k[t.id] === 0); };
  // Still to study: not practised, and not found known by the gap check. The path is the engine's order without these.
  const gOpen = t => !gStat(t).done && !gKnown(t);
  // The simple view (a choice in Settings, off unless the learner turns it on): eight topics that daily speaking needs, one step at a time. Everything
  // else is hidden while it is on (kept on the device).
  const CORE = ['present', 'ask', 'doing', 'past', 'future', 'a-the', 'have-done', 'requests'];
  // Lessons are hidden for now, not deleted (the owner, 2026-12-24): their pages, content and saved progress are all kept,
  // and Home leads with the Speaking book. To bring them back, set this to true and see "Lessons are hidden" in SKILL.md.
  const LESSONS = false;
  const simple = () => Boolean(A.settings().simple);
  const coreTopics = () => CORE.map(topicOf).filter(Boolean);
  // What is left in a topic: its steps, then its practice, then saying it once about your own life. null when done.
  const coreLeft = t => {
    const g = EN.grSteps(P, t), k = (t.tasks || []).findIndex(x => x.kind === 'speak');
    if (g.next >= 0) return { k: 'step', n: g.next + 1, of: g.n };
    if (!gStat(t).done) return { k: 'practice' };
    return k >= 0 && String((P[EN.topicKey(t.id)] || {}).tk || '')[k] !== '1' ? { k: 'say' } : null;
  };
  const gNext = after => {
    if (simple()) { const l = coreTopics(), i = after ? l.indexOf(after) : -1; return l.slice(i + 1).concat(l.slice(0, Math.max(0, i))).find(coreLeft) || null; }
    const path = EN.grPath(GR()), k = after ? path.indexOf(after) : -1; return path.slice(k + 1).find(gOpen) || path.slice(0, Math.max(0, k)).find(gOpen) || null; };
  const grRef = id => { const m = /^gr\.(.+)\.(\d\d)$/.exec(id || ''), t = m && topicOf(m[1]); return t ? { t, i: Number(m[2]) - 1 } : null; };
  // One answer to a grammar question, wherever it was asked: the topic's mark, and the mistake bank for a wrong one.
  const gMark = (it, ok) => { const r = grRef(it.id); if (r) EN.grAnswer(P, r.t, r.i, ok, today()); if (!ok) EN.bankAdd(P, it.id, today()); saveP(); };
  const gFlag = it => { EN.bankDrop(P, it.id); const r = grRef(it.id); if (r) EN.grAnswer(P, r.t, r.i, true, today()); saveP(); };
  const mix = list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (list, n) => mix(list).slice(0, n);
  const minsOf = items => Math.max(1, Math.round(items.reduce((a, it) => a + EN.itemSecs(it), 0) / 60));

  // A line of explanation with its grammar terms made tappable (the glossary, GRAMMAR.terms). `seen` marks a term once
  // in a section, so that a card of rules is not a card of dotted lines. Examples never go through this.
  // A term is a button, and a line may break on either side of a button: the bracket or quote before it and the full
  // stop or comma after it are tied to it, so that no line starts with a lone ".".
  const rich = (text, seen) => {
    const parts = EN.termParts(text, GR().terms).map(p => ({ text: p.text, term: p.term && !(seen && seen.has(p.term)) ? p.term : null, pre: '', post: '' }));
    parts.forEach((p, i) => {
      if (!p.term) return;
      if (seen) { if (seen.has(p.term)) { p.term = null; return; } seen.add(p.term); }
      const b = parts[i - 1], n = parts[i + 1], mb = b && !b.term && /[(\["\u201C\u2018']+$/.exec(b.text), mn = n && !n.term && /^[.,;:!?)\]"\u201D\u2019']+/.exec(n.text);
      if (mb) { p.pre = mb[0]; b.text = b.text.slice(0, -mb[0].length); }
      if (mn) { p.post = mn[0]; n.text = n.text.slice(mn[0].length); }
    });
    return parts.map(p => {
      if (!p.term) return esc(p.text);
      const btn = `<button type="button" class="gt" data-t="${esc(p.term)}" aria-expanded="false">${esc(p.text)}</button>`;
      return p.pre || p.post ? `<span class="nw">${esc(p.pre)}${btn}${esc(p.post)}</span>` : btn;
    }).join('');
  };
  // A term explains itself where it stands: a tap, Enter or Space opens a small note under it; a tap anywhere else,
  // Escape or leaving the page closes it.
  let tipFor = null;
  function tipClose() { const n = $('gtip'); if (n) n.remove(); if (tipFor) tipFor.setAttribute('aria-expanded', 'false'); tipFor = null; }
  function tipOpen(btn) {
    const term = btn.dataset.t, text = GR().terms[term]; tipClose(); if (!text) return;
    const n = document.createElement('div'); n.id = 'gtip'; n.className = 'gtip'; n.setAttribute('role', 'status');
    n.innerHTML = `<b>${esc(term)}</b><span>${esc(text)}</span>`;
    document.body.appendChild(n);
    const r = btn.getBoundingClientRect(), w = n.offsetWidth, h = n.offsetHeight, vw = document.documentElement.clientWidth;
    const left = Math.max(8, Math.min(vw - w - 8, r.left + r.width / 2 - w / 2)), below = r.bottom + h + 14 < innerHeight || r.top - h - 8 < 0;
    n.style.left = `${left + scrollX}px`; n.style.top = `${(below ? r.bottom + 6 : r.top - h - 6) + scrollY}px`;
    btn.setAttribute('aria-expanded', 'true'); tipFor = btn;
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('.gt');
    if (t) { e.preventDefault(); e.stopPropagation(); if (tipFor === t) tipClose(); else tipOpen(t); return; }
    if (tipFor && !e.target.closest('#gtip')) tipClose();
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && tipFor) { const b = tipFor; tipClose(); b.focus(); } });

  // An example sentence is a button: tap it to hear it. What stands in brackets is shown, not spoken.
  // A form table whose first or middle cells are lists ("put, set, reset, shut ...") is laid out one cell under the
  // other: three narrow columns would give such a list a word a line on a phone.
  const formWide = t => { const n = t.form.map(r => Math.max(r[0].length, r[1].length)); return Math.max(...n) >= 100 || n.reduce((x, y) => x + y, 0) / n.length >= 45; };
  const exB = (text, cls) => (!EN.sayable(text) ? `<span class="ex mute${cls ? ' ' + cls : ''}">${esc(text)}</span>` : `<button type="button" class="ex${cls ? ' ' + cls : ''}" data-a="sayG" data-t="${esc(EN.sayable(text))}">${esc(text)}</button>`);
  const gHear = (b, model, slow) => { view.querySelectorAll('.ex.on,.sayl.on').forEach(n => n.classList.remove('on')); b.classList.add('on'); A.speak(b.dataset.t, { model, slow }).then(() => b.classList.remove('on')); };
  // Links out of a topic or a lesson: t:<grammar topic>, l:<list>, u:<book unit>. Each is [part, href, title, where].
  const seeLinks = ids => (ids || []).map(x => {
    const [k, id] = String(x).split(':');
    if (k === 't') { const t = topicOf(id); return t && ['grammar', `#grammar/t/${id}`, tName(t), 'Grammar topic']; }
    if (k === 'l') { const l = LISTS().find(y => y.id === id); return l && ['lists', `#grammar/l/${id}`, l.name, 'Reference list']; }
    const b = bookOf(id), u = b && bUnits(b).find(y => y.id === id); return u && [b.id, `#unit/${id}`, u.title, b.name];
  }).filter(Boolean);
  const seeRows = links => `<div class="lst">${links.map(r => `<a href="${r[1]}" data-c="${r[0]}"><span class="ic sm">${UI[r[0]] || UI.lesson}</span><div class="grow"><b>${esc(r[2])}</b><div class="small kick">${esc(r[3])}</div></div><span class="chev">${UI.chev}</span></a>`).join('')}</div>`;
  // The mark at the end of a topic's row: strong, how far, answers due, or what the gap check found.
  const tTail = (t, s) => (s.st === 'review' ? '<span class="tag on">review</span>'
    : s.st === 'strong' ? `<span class="okt" role="img" aria-label="Strong">${UI.check}</span>`
    : s.seen ? `<span class="gprog" aria-label="${s.right} of ${s.n} right">${s.right}/${s.n}</span>`
    : t.steps && EN.grSteps(P, t).count ? `<span class="gprog">step ${Math.min(EN.grSteps(P, t).count + 1, t.steps.length)}/${t.steps.length}</span>`
    : gKnown(t) ? '<span class="tag ok">known</span>' : gGap(t) ? '<span class="tag tgap">gap</span>' : `<span class="chev">${UI.chev}</span>`);
  const tRow = (t, s, plain) => `<a href="#grammar/t/${t.id}"><div class="grow"><b>${esc(tName(t))}</b><div class="small kick">${lvOf(t) ? `<span class="lvw ${t.level}">${LEVEL[t.level][0]}</span> · ` : ''}${esc(t.name ? t.title : t.use)}</div></div>${plain && !gStat(t).seen ? `<span class="chev">${UI.chev}</span>` : tTail(t, s || gStat(t))}</a>`;

  /* "Now you": a speaking or a writing task with three things to tick and a model answer. The book units and the grammar
     topics share it. A page may hold two, so every card and button carries the task's number (data-k).
     o: { saved(k): the text written before, isDone(k), onDone(k, task, text) } */
  function taskUI(tasks, o) {
    const stt = tasks.map(() => ({ rec: false, take: null }));
    const recRow = k => { const t = tasks[k], s = stt[k]; return A.canRecord ? `<div class="rowx"><button type="button" class="round big${s.rec ? ' rec' : ''}" data-a="trec" data-k="${k}" aria-label="${s.rec ? 'Stop recording' : 'Record yourself'}">${s.rec ? ICON.stop : ICON.mic}</button><span class="grow small kick">${s.rec ? 'Recording. Tap to stop.' : s.take ? 'Listen to yourself, then tick honestly.' : `Record yourself: about ${t.secs} seconds.`}</span>${s.take && !s.rec ? `<button type="button" class="round line" data-a="tplay" data-k="${k}" aria-label="Play my recording">${ICON.play}</button>` : ''}</div>` : '<p class="small kick">Say it aloud, standing up, as if the person were in front of you.</p>'; };
    const html = k => { const t = tasks[k], was = o.isDone && o.isDone(k); return `<section class="card ub" id="task${k}"><h3>${t.kind === 'speak' ? 'Now you: say it' : 'Now you: write it'}</h3><p style="font-size:16px"><b>${esc(t.ask)}</b></p>
      ${t.kind === 'speak' ? `<div id="trow${k}">${recRow(k)}</div>` : `<textarea class="inp wide" id="ttext${k}" rows="6" aria-label="Your text" placeholder="At least ${plural(t.min, 'sentence')}" ${NOFIX}>${esc(o.saved ? o.saved(k) : '')}</textarea>`}
      <div>${t.checklist.map(x => `<label class="ck"><input type="checkbox"><span>${esc(x)}</span></label>`).join('')}</div>
      <details class="more"><summary>${t.kind === 'speak' ? 'A model answer' : 'A model text'}</summary><div class="rowx"><button type="button" class="round line" data-a="sayT" data-t="${esc(plainLine(t.model))}" aria-label="Hear the model">${ICON.play}</button><span class="grow">${t.kind === 'speak' ? strongLine(t.model) : esc(t.model)}</span></div></details>
      <button type="button" class="btn ghost" id="tbtn${k}" data-a="tdone" data-k="${k}">${t.kind === 'speak' ? (was ? 'Said. Say it again' : 'I said it') : (was ? 'Save my new text' : 'Save my text')}</button></section>`; };
    const acts = {
      async trec(btn) {
        const k = Number(btn.dataset.k), s = stt[k], row = $('trow' + k); if (!row) return;
        if (s.rec) { s.rec = false; const tk = await A.recStop(); if (!row.isConnected) return; if (tk) s.take = tk; }
        else {
          if (stt.some(x => x.rec)) return;
          try { await A.recStart(); s.rec = true; } catch (e) { toast(e.message); }
          if (!row.isConnected) { A.recCancel(); return; }
        }
        row.innerHTML = recRow(k);
      },
      tplay: btn => { const s = stt[Number(btn.dataset.k)]; if (s.take) A.play(s.take.blob); },
      tdone: btn => {
        const k = Number(btn.dataset.k), t = tasks[k]; let text = '';
        if (t.kind === 'write') { text = $('ttext' + k).value.trim(); if (text.split(/[.?!]+/).filter(x => x.trim()).length < t.min) { toast(`Write at least ${plural(t.min, 'sentence')}`); return; } }
        o.onDone(k, t, text); btn.textContent = 'Done'; btn.disabled = true;
      },
    };
    return { html, acts };
  }

  /* A run of questions on a screen of its own: no tabs, a bar with a way out and one part per stage, then a result.
     Every grammar run uses it.  o: { back, head (html over the question), items, segs: [{ name, n }], src, quick, skip,
     again, more() and moreName (questions that join at the end), onItem(it, ok), onFlag(it), acts,
     done(r) -> the html of the result, or null when it has painted a page itself } */
  function focusRun(o) {
    const segs = (o.segs && o.segs.length ? o.segs : [{ name: '', n: o.items.length }]).slice(), t0 = Date.now();
    const cells = () => { const b = $('fsegs'); if (b) { b.style.gridTemplateColumns = segs.map(x => `minmax(10px,${Math.max(1, x.n)}fr)`).join(' '); b.innerHTML = segs.map(() => '<i></i>').join(''); } };
    const fill = (answered, at, word) => {
      const list = [...view.querySelectorAll('#fsegs i')]; let from = 0, name = '';
      segs.forEach((sg, k) => { const f = Math.max(0, Math.min(1, (answered - from) / Math.max(1, sg.n))), cur = at >= from && at < from + sg.n; if (list[k]) { list[k].className = f >= 1 ? 'done' : cur || f > 0 ? 'now' : ''; list[k].style.setProperty('--f', f.toFixed(3)); } if (cur) name = sg.name; from += sg.n; });
      const lab = $('flab'); if (lab) lab.textContent = word === undefined ? name : word;
    };
    paint(`<div class="sbar"><a class="x" href="${o.back}" data-a="fx" aria-label="Close. Your answers are kept.">${ICON.x}</a><div class="segs" id="fsegs" role="img" aria-label="${esc(segs.map(x => x.name).filter(Boolean).join(', then ') || 'How far you are')}"></div><span class="kick" id="flab"></span></div>${o.head || ''}<div id="run"></div>`,
      Object.assign({ fx: () => { if (location.hash === o.back) route(); else location.hash = o.back; } }, o.acts || {}), 'session');
    cells();
    RUN = Runner($('run'), o.items, {
      label: 'Question', src: o.src || 'grammar', again: o.again !== false, quick: o.quick, skip: o.skip, rich: why => rich(why, new Set()),
      more: o.more ? () => { const extra = o.more() || []; if (extra.length) { segs.push({ name: o.moreName || '', n: extra.length }); cells(); } return extra; } : null,
      onDraw: d => (d.round > 1 ? fill(1e9, -1, 'Once more') : fill(d.i + (d.done ? 1 : 0), d.i)),
      onItem: o.onItem, onFlag: o.onFlag,
      onEnd: r => {
        RUN = null; fill(1e9, -1, '');
        const html = o.done(Object.assign(r, { mins: Math.max(1, Math.round((Date.now() - t0) / 60000)) }));
        if (html !== null && $('run')) { $('run').innerHTML = html; wake(); window.scrollTo(0, 0); }
      },
    });
  }
  const doneHero = (r, line) => `<div class="donehero">${UI.check}<h2>${r.right} of ${r.total}</h2><p>${esc(line)}</p></div>`;
  const missLine = r => (r.right === r.total ? 'right the first time.' : `right the first time. The ${r.total - r.right === 1 ? 'one you missed comes' : `${r.total - r.right} you missed come`} back in your reviews.`);

  /* ----- a topic taught in steps ----- */
  // One lesson from top to bottom: the whole topic in one table, numbered steps that each answer one question and end in
  // a quick check, everyday sentences, mistakes, practice, the learner's own task, and last what daily speaking can skip.
  // An ending such as -ing or -s stays on one line with its hyphen.
  const ends = h => h.replace(/(^|[\s(>])(-[a-z]{1,4})\b/g, '$1<span class="nb">$2</span>');
  function stepsBody(t, x) {
    const lean = simple(), shown = id => !lean || CORE.includes(id);
    const mk = c => ends(esc(c).replace(/\*([^*]+)\*/g, '<b class="kw">$1</b>'));
    const table = (k, first) => `<div class="stt"><table class="${k.cols.length > 3 && k.rows.some(r => r.some(c => c.replace(/\*/g, '').length > 11)) ? 'stack' : ''}${first ? ' gl' : ''}">${k.title ? `<caption>${esc(k.title)}</caption>` : ''}<thead><tr>${k.cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${k.rows.map(r => `<tr>${r.map((c, i) => (i ? `<td data-l="${esc(k.cols[i])}">${mk(c)}</td>` : `<th scope="row">${mk(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table>${k.note ? `<p class="small">${mk(k.note)}</p>` : ''}</div>`;
    const step = (p, i) => `<details class="card gstep${x.st.done[i] ? ' ok' : ''}" name="gsteps" id="s${i + 1}"${i === x.st.next ? ' open' : ''}><summary><i>${i + 1}</i><h3>${ends(esc(p.name))}</h3><span class="gdn">${x.st.done[i] ? 'Done' : ''}</span></summary><div class="gsec">${p.say.map(y => `<p>${mk(y)}</p>`).join('')}${(p.tables || []).map(k => table(k)).join('')}${p.ex ? `<ul class="sex">${p.ex.map(e => `<li>${mk(e)}</li>`).join('')}</ul>` : ''}${p.tip ? `<div class="ub-tip">${UI.bulb}<p>${mk(p.tip)}</p></div>` : ''}
      ${p.not ? `<div class="fx"><div class="fx-w"><i>✕</i><span class="strike">${esc(p.not.wrong)}</span></div><div class="fx-r"><i>✓</i><span>${esc(p.not.right)}</span></div></div>` : ''}
      ${(p.to || []).some(shown) ? `<p class="small">Learn these: ${p.to.filter(shown).map(topicOf).filter(Boolean).map(o => `<a href="#grammar/t/${o.id}">${esc(tName(o))}</a>`).join(' · ')}</p>` : ''}
      <div class="qk" id="qk${i}">${quickHtml(t, i, 0, 0)}</div></div></details>`;
    const part = {
      glance: `<section class="card gsec" id="sec-glance"><h2>The whole topic in one look</h2>${table(t.glance, true)}</section>`,
      daily: `<details class="card advd" id="sec-daily"><summary><span><b>Everyday sentences</b><span class="small">Ready to use at home, in shops and at work, with a short talk.</span></span></summary><div class="advb"><div class="daily">${t.daily.map(d => `<div><b>${esc(d.name)}</b><ul>${d.ex.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>`).join('')}</div>
        <h3>${esc(t.talk.title)}</h3><dl class="talk">${t.talk.lines.map(l => `<div><dt>${esc(l[0])}</dt><dd>${mk(l[1])}</dd></div>`).join('')}</dl></div></details>`,
      traps: `<details class="card advd" id="sec-traps"><summary><span><b>Common mistakes</b><span class="small">${plural(t.traps.length, 'mistake')} to check yourself against.</span></span></summary><div class="advb">${t.traps.map(x.trap).join('')}</div></details>`,
      see: `${t.anim ? `<details class="card advd" id="sec-see"><summary><span><b>See the sentence change</b><span class="small">Tap each tab and watch the words move.</span></span></summary><div class="advb"><div id="anim"></div></div></details>` : ''}`,
      prac: `<section class="card gsec" id="sec-prac" data-c="grammar">${x.prac()}</section>`,
      task: `${x.tasks ? `<details class="card advd" id="sec-task"><summary><span><b>Your turn</b><span class="small">Write and speak about your own life. This is where it becomes yours.</span></span></summary><div class="advb">${x.tasks}</div></details>` : ''}`,
      adv: `<details class="card advd" id="sec-adv"><summary><span><b>Advanced</b><span class="small">Not needed for daily speaking. Open it when the steps feel easy.</span></span></summary><div class="advb"><section class="gsec" style="gap:0">${t.rules.map(x.rule).join('')}</section>${x.vs}${x.say}</div></details>`,
    }, steps = `<h2 class="part">Learn it, one step at a time</h2><div class="gsteps">${t.steps.map(step).join('')}</div>`, card = '<section class="card lesson" id="lesson" data-c="grammar"></section>';
    if (lean) return `${card}${steps}${part.prac}<div class="gsteps">${part.task}${part.daily}
      <details class="card advd" id="sec-more"><summary><span><b>More</b><span class="small">Not needed now: a summary table, common mistakes, the moving sentence, advanced rules.</span></span></summary><div class="advb">${part.glance}<div class="gsteps">${part.traps}${part.see}${part.adv}</div></div></details></div>`;
    return `${card}${part.glance}${steps}<h2 class="part">Use it</h2><div class="gsteps">${part.daily}${part.traps}${part.see}</div>${part.prac}<div class="gsteps">${part.task}${part.adv}</div>`;
  }
  // The quick checks of a step, one at a time: the answer and the reason at once, nothing saved.
  function quickHtml(t, i, n, right) {
    const l = t.steps[i].try, q = l[n];
    return `<p><span class="kick">Quick check ${n + 1} of ${l.length}</span>${esc(q.q)}</p><div class="qko" data-n="${n}" data-r="${right}">${q.options.map((o, k) => `<button type="button" class="pick" data-a="qk" data-s="${i}" data-k="${k}">${esc(o)}</button>`).join('')}</div><div class="qkr" role="status"></div>`;
  }
  function quickCheck(t, b, stepDone) {
    const i = Number(b.dataset.s), box = $('qk' + i);
    if (b.dataset.go) { box.innerHTML = quickHtml(t, i, Number(b.dataset.go) - 1, Number(b.dataset.r)); const f = box.querySelector('button'); if (f) f.focus({ preventScroll: true }); return; }
    const row = b.parentNode, n = Number(row.dataset.n), l = t.steps[i].try, q = l[n], ok = Number(b.dataset.k) === q.answer, right = Number(row.dataset.r) + (ok ? 1 : 0), last = n + 1 === l.length;
    row.querySelectorAll('button').forEach(o => { o.disabled = true; if (Number(o.dataset.k) === q.answer) o.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    const go = (act, text, cls, extra) => `<button type="button" class="${cls}" data-a="${act}" ${extra}>${esc(text)}</button>`, again = `data-s="${i}" data-go="1" data-r="0"`, onward = t.steps[i + 1] ? ['ostep', `Next: step ${i + 2}`, `data-i="${i + 2}"`] : ['jump', 'Go to practice', 'data-to="sec-prac"'];
    // Done with one miss at most; fewer right asks for another look, and the learner may still go on.
    const pass = last && right >= l.length - 1; if (pass) stepDone(i);
    box.querySelector('.qkr').innerHTML = `<p class="small"><b>${ok ? 'Right.' : 'Not this one.'}</b> ${ends(esc(q.why))}</p>${!last ? go('qk', 'Next question', 'pick', `data-s="${i}" data-go="${n + 2}" data-r="${right}"`)
      : `<p class="small"><b>${right} of ${l.length} right.</b> ${pass ? 'This step is done.' : 'Read the step once more, then try again.'}</p><div class="qkn">${pass ? go(onward[0], onward[1], 'btn', onward[2]) + go('qk', 'Try again', 'link', again) : go('qk', 'Try again', 'btn', again) + go(onward[0], 'Go on anyway', 'link', onward[2])}</div>`}`;
  }
  // Opens every folded part around a place on the page.
  const openUp = n => { for (let d = n && n.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) d.open = true; };
  /* ----- a topic ----- */
  function viewTopic(id, sub) {
    const t = topicOf(id); if (!t) return false;
    if (sub === 'p') { topicPractice(t); return true; }
    const v2 = t.v === 2, g = groupOf(t), key = EN.topicKey(t.id), tasks = t.tasks || [], lv = lvOf(t);
    const tdone = k => String((P[key] || {}).tk || '')[k] === '1';
    const needs = (t.needs || []).map(topicOf).filter(Boolean), see = seeLinks(t.see), nx = gNext(t);
    const words = JSON.stringify(t.steps ? [t.hook, t.glance, t.steps, t.daily, t.talk, t.traps] : [t.hook, t.use, t.when, t.form, t.rules.filter(r => !r.more), t.vs, t.say, t.traps]).split(/\s+/).length, readM = Math.max(2, Math.round(words / 170));
    // A topic taught in steps has plain examples: only its sound section speaks.
    const exT = (text, cls) => (t.steps ? `<span class="ex${cls ? ' ' + cls : ''}">${esc(text)}</span>` : exB(text, cls));
    let slow = false;
    const main = t.rules.filter(r => !r.more), more = t.rules.filter(r => r.more), sU = new Set(), sR = new Set(), sT = new Set(), sS = new Set(), sV = new Set(), sF = new Set(), sH = new Set();
    const rule = (r, i) => `<div class="rule"><p class="rt"><b>${i + 1}.</b> ${rich(r.r, sR)}</p><div class="exs">${r.ex.map(e => exT(e)).join('')}</div>${r.not ? `<span class="no small"><span class="strike">${esc(r.not)}</span></span>` : ''}</div>`;
    const fxR = (x, inner) => (t.steps ? `<div class="fx-r">${inner}</div>` : `<button type="button" class="fx-r" data-a="sayG" data-t="${esc(EN.sayable(x.right))}">${inner}</button>`);
    // "(Step 3)" in the note of a mistake opens that step.
    const toStep = h => (t.steps ? h.replace(/\(Step (\d+)\)/g, '<button type="button" class="link inl" data-a="ostep" data-i="$1">Step $1</button>') : h);
    const trap = (x, i) => (x.habit
      ? `<div class="fx hab" id="m${i + 1}"><span class="hb">Indian English habit</span><div class="fx-h"><small>Often said</small><span>${esc(x.wrong)}</span></div>${fxR(x, `<i>✓</i><span><small>Standard</small>${esc(x.right)}</span>`)}<p>${toStep(rich(x.note, sT))}</p></div>`
      : `<div class="fx" id="m${i + 1}"><div class="fx-w"><i>✕</i><span class="strike">${esc(x.wrong)}</span></div>${fxR(x, `<i>✓</i><span>${esc(x.right)}</span>`)}<p>${toStep(rich(x.note, sT))}</p></div>`);
    const prac = () => {
      const s = gStat(t), run = EN.grRun(t, s.a), mins = minsOf(run.ids.map(i => t.practice[i]));
      const label = !s.seen ? `Practise · ${plural(run.ids.length, 'question')}` : run.kind === 'new' ? `${s.done ? 'More practice' : 'Continue'} · ${plural(run.ids.length, 'new question')}` : `Practise again · ${plural(run.ids.length, 'question')}`;
      return `<div class="between"><h2>Practice</h2><span class="kick">${s.seen ? `${s.right} of ${s.n} right` : `${s.n} questions${s.n > 13 ? ', about ten at a time' : ''}`}</span></div>
        ${v2 ? `<div class="stg">${s.stages.map((x, k) => `<div><span>${EN.GR_STAGES[k]}</span>${bar(x.right, x.of)}</div>`).join('')}</div>` : s.seen ? bar(s.right, s.n) : ''}
        ${s.due ? `<p class="small">${s.due === 1 ? 'One of your answers here is' : `${s.due} of your answers here are`} due in your reviews. <button type="button" class="link inl" data-a="review">Review now</button></p>` : ''}
        ${s.low ? '<p class="small">Fewer than 6 in 10 of your answers are right so far, so this topic stays open on your path.</p>' : ''}
        <a class="btn" id="gpr" href="#grammar/t/${t.id}/p">${esc(label)}</a>
        <p class="small kick">About ${plural(mins, 'minute')}${v2 ? ': first the idea, then the form, then real use' : ''}. A wrong answer comes back in your reviews.</p>`;
    };
    const TK = taskUI(tasks, {
      saved: k => noteOf(`ht.${t.id}.${k + 1}`), isDone: tdone,
      onDone: (k, task, text) => {
        if (task.kind === 'write') setNote(`ht.${t.id}.${k + 1}`, text.slice(0, 4000));
        const st = P[key] || { s: false, d: today(), r: true, v: 0, n: null }, tk = tasks.map((_, j) => (j === k || String(st.tk || '')[j] === '1' ? '1' : '0')).join('');
        P[key] = Object.assign(st, { tk }); saveP();
        logIt({ slug: key, k: task.kind === 'speak' ? 'speak' : 'write' }); promote();
      },
    });
    // One main button at each point: practise first, then the learner's own task, then the next topic.
    const promote = () => {
      const s = gStat(t), left = tasks.map((_, k) => k).filter(k => !tdone(k) && (!simple() || tasks[k].kind === 'speak')), open = t.steps && EN.grSteps(P, t).next >= 0, mainId = open ? '' : !s.done ? 'gpr' : left.length ? 'tbtn' + left[0] : nx ? 'gnext' : 'gpr';
      ['gpr', 'gnext'].concat(tasks.map((_, k) => 'tbtn' + k)).forEach(i => { const n = $(i); if (n) n.classList.toggle('ghost', i !== mainId); });
      if (t.steps && $('lesson')) { $('lesson').innerHTML = lessonCard(s, left); wake(); }
    };
    // A topic taught in steps: the card at the top always holds the next thing to do.
    const lessonCard = (s, left) => {
      const st = EN.grSteps(P, t), all = st.next < 0;
      const main = !all ? `<button type="button" class="btn" data-a="ostep" data-i="${st.next + 1}">${st.count ? 'Continue' : 'Start'}: step ${st.next + 1}</button><p class="small kick">${esc(t.steps[st.next].name)}</p>`
        : !s.done ? `<a class="btn" href="#grammar/t/${t.id}/p">${s.seen ? 'Continue the practice' : 'Now practise'}</a>`
        : left.length ? `<a class="btn" href="#sec-task" data-a="jump" data-to="task${left[0]}">Your turn: ${tasks[left[0]].kind === 'speak' ? 'say it' : 'write it'}</a>`
        : nx ? `<a class="btn" href="#grammar/t/${nx.id}">Next topic: ${esc(tName(nx))}</a>` : `<a class="btn" href="${simple() ? '#home">Home' : '#grammar">All grammar'}</a>`;
      return `<div class="between"><h2>${all ? 'All steps done' : 'Your lesson'}</h2><span class="kick">${st.count} of ${st.n} steps</span></div>${bar(st.count, st.n)}${main}`;
    };
    const showStep = n => {
      const d = $('s' + n); if (!d) return;
      d.open = true; d.querySelector('summary').focus({ preventScroll: true });
      d.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    };
    const stepDone = i => {
      if (EN.grSteps(P, t).done[i]) return;
      EN.grStepDone(P, t, i, today()); saveP();
      const d = $('s' + (i + 1)); d.classList.add('ok'); d.querySelector('summary .gdn').textContent = 'Done';
      promote();
    };
    const secs = [t.when ? ['sec-when', 'When'] : null, ['sec-form', 'Form'], ['sec-rules', 'Rules'], t.vs ? ['sec-vs', 'Compare'] : null, t.say ? ['sec-say', 'Sound'] : null, ['sec-traps', 'Mistakes'], ['sec-prac', 'Practice'], tasks.length ? ['task0', 'Now you'] : null].filter(Boolean);
    const vsAll = (t.vs || []).map((v, i) => `<section class="card gsec vs"${i ? '' : ' id="sec-vs"'}><div><p class="kick">Compare</p><h2>${esc(v.title)}</h2></div><div class="vst"><span class="hd a"><span>${rich(v.cols[0], sV)}</span></span><span class="hd b"><span>${rich(v.cols[1], sV)}</span></span>${v.rows.map(r => `${exT(r[0], 'a')}${exT(r[1], 'b')}<span class="ch">${rich(r[2], sV)}</span>`).join('')}</div>${v.tip ? `<div class="ub-tip">${UI.bulb}<p>${rich(v.tip, sV)}</p></div>` : ''}</section>`).join(''), sayAll = t.say ? `<section class="card gsec" id="sec-say" data-c="sounds"><div class="between"><h2>How it sounds</h2>${A.canListen ? '<button type="button" class="pick slowp" data-a="slow" aria-pressed="false">Slow</button>' : ''}</div>${t.say.map(x => `<div class="sayp"><p class="rt">${rich(x.r, sS)}</p>${x.ex.map(e => `<button type="button" class="sayl" data-a="sayM" data-t="${esc(EN.sayable(e))}">${ICON.play}<span>${esc(e)}</span></button>`).join('')}</div>`).join('')}${/[A-Z]{2,}/.test(JSON.stringify(t.say)) ? PR_KEY : ''}</section>` : '';
    paint(`<div data-c="grammar"><p class="kick">${esc(t.steps ? t.title : t.name || 'Everyday grammar')}</p><h1>${esc(t.steps ? tName(t) : t.title)}</h1>
        ${simple() ? '' : `<p class="tmeta">${lv ? `<span class="lv ${lv}">${LEVEL[lv][0]}</span>` : ''}<span>${esc(gName(g))}</span><span>${t.steps ? `${plural(t.steps.length, 'short step')}` : `about ${readM} minutes to read`}</span></p>`}</div>
      ${needs.length && !simple() ? `<p class="needs"><span class="kick">Before this</span>${needs.map(n => { const ok = gStat(n).done || gKnown(n); return `<a href="#grammar/t/${n.id}"${ok ? ' class="ok"' : ''}>${esc(tName(n))}${ok ? ' ✓' : ''}</a>`; }).join('')}</p>` : ''}
      ${t.hook ? `<section class="card hookc" data-c="grammar"><p class="kick">In one line</p><p class="hk">${rich(t.hook, sH)}</p>${simple() ? '' : `<p class="small">${rich(t.use, sH)}</p>`}</section>` : `<p>${rich(t.use, sH)}</p>`}
      ${t.steps ? stepsBody(t, { st: EN.grSteps(P, t), trap, rule, prac, vs: vsAll, say: sayAll, tasks: tasks.map((_, k) => `<div data-c="grammar">${TK.html(k)}</div>`).join('') }) : `<nav class="chips" data-c="grammar" aria-label="On this page">${secs.map(x => `<a href="#" data-a="jump" data-to="${x[0]}">${x[1]}</a>`).join('')}</nav>
      ${t.when ? `<section class="card gsec" id="sec-when"><h2>When to use it</h2><ol class="when">${t.when.yes.map(w => `<li><b>${esc(w.name)}</b><p class="rt">${rich(w.r, sU)}</p><div class="exs">${w.ex.map(e => exT(e)).join('')}</div></li>`).join('')}</ol>${t.when.words ? `<p class="small"><b>Words that often come with it:</b> ${esc(t.when.words)}</p>` : ''}${t.when.no ? `<div class="whno"><h3>Use another form for</h3>${t.when.no.map(w => { const o = topicOf(w.t); return `<div><b>${esc(w.name)}</b>${exB(w.ex)}${o ? `<a href="#grammar/t/${o.id}">${esc(tName(o))}</a>` : ''}</div>`; }).join('')}</div>` : ''}</section>` : ''}
      ${t.anim ? `<section class="card" id="sec-see"><h2>See it move</h2><p class="small kick" style="margin:0">Tap each tab and watch what changes.</p><div id="anim"></div></section>` : ''}
      <section class="card gsec" id="sec-form"><h2>The form</h2><div class="ftab${formWide(t) ? ' wide' : ''}">${t.form.map(r => `<span>${rich(r[0], sF)}</span><span class="f">${esc(r[1])}</span><span class="x">${exB(r[2])}</span>`).join('')}</div><p class="small kick">${A.canListen ? 'Tap any example on this page to hear it.' : 'This browser has no voice, so the examples are silent here.'}</p></section>
      <section class="card gsec" style="gap:0" id="sec-rules"><h2 style="padding-bottom:8px">The rules</h2>${main.map(rule).join('')}${more.length ? `<details class="mored"><summary>More detail · ${plural(more.length, 'more rule')}</summary><div>${more.map((r, i) => rule(r, main.length + i)).join('')}</div></details>` : ''}</section>
      ${vsAll}
      ${sayAll}
      <section class="card gsec" id="sec-traps"><h2>Common mistakes</h2>${t.traps.map(trap).join('')}</section>
      <section class="card gsec" id="sec-prac" data-c="grammar">${prac()}</section>
      ${tasks.map((_, k) => `<div data-c="grammar">${TK.html(k)}</div>`).join('')}`}
      ${see.length && !simple() ? `<section class="card gsec" style="gap:0"><h2>See also</h2>${seeRows(see)}</section>` : ''}
      ${nx ? `<a class="btn ghost" id="gnext" href="#grammar/t/${nx.id}">Next topic: ${esc(tName(nx))}</a>` : ''}
      ${simple() ? '' : '<a class="btn ghost" href="#grammar">All grammar</a>'}`, Object.assign({
      jump: b => { const n = $(b.dataset.to); openUp(n); if (n) n.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); },
      sayG: b => gHear(b, false, false),
      sayM: b => gHear(b, true, slow),
      slow: b => { slow = !slow; b.setAttribute('aria-pressed', String(slow)); },
      review: () => startReview(),
      qk: b => quickCheck(t, b, stepDone),
      ostep: b => showStep(Number(b.dataset.i)),
    }, sayActs, TK.acts));
    promote();
    // In a topic taught in steps the animation is folded: it is drawn when it is first opened, as it needs its width.
    const see1 = t.steps && $('sec-see');
    if (see1) see1.addEventListener('toggle', () => { if (see1.open && !see1.dataset.on) { see1.dataset.on = '1'; EN.anim.draw($('anim'), t.anim); const b = $('anim').querySelector('[data-fr-say]'); if (b) b.remove(); } });
    else if (t.anim) EN.anim.draw($('anim'), t.anim);
    // Opening a step closes the one before it, so its top is brought back into view.
    view.querySelectorAll('.gstep>summary').forEach(h => h.addEventListener('click', () => setTimeout(() => { const d = h.parentNode, y = d.getBoundingClientRect().top; if (d.open && (y < 60 || y > innerHeight / 2)) d.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); }, 0)));
    // Opened at one place: a common mistake (from search), the rules, or "Now you" (from the end of a practice run).
    const at = /^m\d+$/.test(sub || '') || (t.steps && /^s\d+$/.test(sub || '')) ? $(sub) : sub === 'task' ? $('task' + Math.max(0, tasks.findIndex((x, k) => !tdone(k) && (!simple() || x.kind === 'speak')))) : sub === 'rules' ? $(t.steps ? 's1' : 'sec-rules') : null;
    openUp(at);
    if (at) { if (/^m\d/.test(sub)) at.classList.add('hit'); setTimeout(() => { if (at.isConnected) at.scrollIntoView({ block: /^m\d/.test(sub) ? 'center' : 'start' }); }, 60); }
    return true;
  }
  // The practice of a topic. The marks decide what is asked: see EN.grRun.
  function topicPractice(t) {
    const before = gStat(t), run = EN.grRun(t, before.a), items = run.ids.map(i => t.practice[i]), res = {}, tasks = t.tasks || [];
    const segs = items.some(it => it.stage) ? [1, 2, 3].map(s => ({ stage: s, name: EN.GR_STAGES[s - 1], n: items.filter(it => it.stage === s).length })).filter(x => x.n) : null;
    focusRun({
      back: `#grammar/t/${t.id}`, items, segs, src: 'topic',
      head: `<p class="kick">${esc(tName(t))}${run.kind === 'again' ? ' · again' : ''}</p>`,
      onItem: (it, ok) => { res[it.id] = ok; gMark(it, ok); },
      onFlag: it => { res[it.id] = true; gFlag(it); },
      acts: { more: () => { topicPractice(t); window.scrollTo(0, 0); } },
      done: r => {
        const s = gStat(t), again = t.steps ? [...new Set(items.filter(it => it.step && res[it.id] === false).map(it => it.step))].sort((p, q) => p - q) : [], key = EN.topicKey(t.id), nx = gNext(t), left = tasks.findIndex((x, k) => String((P[key] || {}).tk || '')[k] !== '1' && (!simple() || x.kind === 'speak')), next = EN.grRun(t, s.a);
        logIt({ slug: key, k: 'grammar', mins: r.mins, right: r.right, total: r.total });
        if (!before.done && s.done && r.right * 10 >= r.total * 7) celebrate();
        const st1 = segs && items.filter(it => it.stage === 1), weakIdea = st1 && st1.length >= 2 && st1.filter(it => res[it.id]).length / st1.length < 0.6;
        const main = s.low ? '<button type="button" class="btn" data-a="more">Practise again</button>'
          : left >= 0 ? `<a class="btn" href="#grammar/t/${t.id}/task">Now you: ${tasks[left].kind === 'speak' ? 'say it' : 'write it'}</a>`
          : nx ? `<a class="btn" href="#grammar/t/${nx.id}">Next topic: ${esc(tName(nx))}</a>` : `<a class="btn" href="${simple() ? '#home">Home' : '#grammar">All grammar'}</a>`;
        return `${doneHero(r, missLine(r))}
          ${segs ? `<section class="card" data-c="grammar" style="gap:2px">${segs.map(sg => { const own = items.filter(it => it.stage === sg.stage), ok = own.filter(it => res[it.id]).length; return `<div class="prow"><b>${sg.name}</b>${bar(ok, own.length)}<span>${ok}/${own.length}</span></div>`; }).join('')}
            <p class="small kick" style="padding-top:6px">${s.st === 'strong' ? 'This topic is strong now.' : `${s.right} of the topic's ${s.n} questions are right so far.`}${s.low ? ` Fewer than 6 in 10 of your answers are right, so the topic stays open: read the ${t.steps ? 'steps' : 'rules'} once more, then practise again.` : weakIdea ? ` The idea is not firm yet: read the ${t.steps ? 'steps' : 'rules'} once more before you go on.` : ''}</p></section>` : ''}
          ${!segs && s.low ? '<p class="small kick">Fewer than 6 in 10 of your answers are right, so the topic stays open.</p>' : ''}
          ${again.length ? `<section class="card gsec again" data-c="grammar"><h2>Look at ${again.length === 1 ? 'this step' : 'these steps'} again</h2>${again.map(n => `<a class="quiet" href="#grammar/t/${t.id}/s${n}">Step ${n}: ${esc(t.steps[n - 1].name)} ${UI.chev}</a>`).join('')}</section>` : ''}
          ${main}
          ${next.kind === 'new' && !s.low ? `<button type="button" class="btn ghost" data-a="more">More practice · ${plural(next.ids.length, 'new question')}</button>` : ''}
          <a class="btn ghost" href="#grammar/t/${t.id}">Back to the topic</a>`;
      },
    });
  }
  // Mixed questions from several topics: a group's review, or the mixed practice. key: where the best score is kept.
  function mixedRun(o) {
    if (!o.items.length) { location.replace('#grammar'); return; }
    focusRun({
      back: '#grammar', items: o.items, src: 'grammar', head: `<div><p class="kick">No hint of which rule is being tested, as in real speech</p><h1>${esc(o.title)}</h1></div>`,
      onItem: gMark, onFlag: gFlag, acts: { again: () => { o.again(); window.scrollTo(0, 0); } },
      done: r => {
        if (o.key) { const old = P[o.key]; if (!old || !old.k || r.right >= old.k[0]) P[o.key] = { s: true, d: (old && old.d) || today(), r: true, v: 0, n: null, t: r.mins, k: [r.right, r.total] }; saveP(); }
        logIt({ slug: o.key || 'hr.mix', k: 'grammar', mins: r.mins, right: r.right, total: r.total });
        return `${doneHero(r, missLine(r))}<a class="btn" href="#grammar">Back to Grammar</a><button type="button" class="btn ghost" data-a="again">Another round</button>`;
      },
    });
  }
  const askable = t => t.practice.filter(it => it.t !== 'say' && (it.stage || 2) >= 2);
  function groupReview(n) {
    const g = GR().groups[n - 1]; if (!g || !g.topics.length) return false;
    const per = g.topics.length <= 5 ? 3 : g.topics.length <= 8 ? 2 : 1;
    let items = g.topics.flatMap(t => pick(askable(t), per));
    if (items.length < 12) items = items.concat(pick(g.topics.flatMap(askable).filter(it => !items.includes(it)), 12 - items.length));
    mixedRun({ title: `Review: ${gName(g)}`, items: mix(items), key: `hr.g${n}`, again: () => groupReview(n) });
    return true;
  }
  function mixedPractice() {
    const mine = TOPICS().filter(t => gStat(t).seen > 0 || gKnown(t)), from = mine.length >= 3 ? mine : EN.grPath(GR()).filter(t => EN.grLevel(t) === 'core');
    mixedRun({ title: 'Mixed practice', items: pick(from.flatMap(askable), 15), key: null, again: mixedPractice });
  }

  /* ----- "Find your gaps" ----- */
  const GAP_KEY = 'english.gap';
  const gapParts = () => EN.GR_LEVELS.map(l => { const ps = EN.grProbes(TOPICS().filter(t => t.v === 2 && EN.grLevel(t) === l)); return { l, ps, mins: minsOf(ps.map(x => x.t.practice[x.first])) }; }).filter(x => x.ps.length);
  const gapDraft = () => { const d = store.get(GAP_KEY, null); return d && d.d === today() && d.ans && Array.isArray(d.order) && Object.keys(d.ans).length ? d : null; };
  function gapRun(level) {
    const part = gapParts().find(x => x.l === level); if (!part) return false;
    const old = gapDraft(), draft = old && old.l === level ? old : { l: level, d: today(), ans: {}, order: mix(part.ps).map(x => x.t.id) };
    const ps = draft.order.map(id => part.ps.find(x => x.t.id === id)).filter(Boolean).concat(part.ps.filter(x => !draft.order.includes(x.t.id)));
    const ans = draft.ans, id1 = x => EN.grItemId(x.t, x.first), id2 = x => EN.grItemId(x.t, x.second);
    // A right answer to a choice may be a guess: such a topic gets its second question.
    const twice = x => x.second !== null && EN.grGuessable(x.t.practice[x.first]);
    const confirm = () => ps.filter(x => twice(x) && ans[id1(x)] === true && !(id2(x) in ans)).map(x => x.t.practice[x.second]);
    const finish = mins => {
      const was = gapOf() || { k: {}, p: {} }, k = Object.assign({}, was.k);
      ps.forEach(x => { k[x.t.id] = ans[id1(x)] === true && (!twice(x) || ans[id2(x)] === true) ? 1 : 0; });
      setNote('g.gram', JSON.stringify({ d: today(), k, p: Object.assign({}, was.p, { [level]: today() }) }));
      try { localStorage.removeItem(GAP_KEY); } catch (e) { /* nothing kept */ }
      logIt({ slug: 'g.gram', k: 'grammar', mins: mins || 1 });
      location.replace('#grammar/check');
    };
    let items = ps.filter(x => !(id1(x) in ans)).map(x => x.t.practice[x.first]), more = confirm;
    if (!items.length) { items = confirm(); more = null; }
    if (!items.length) { finish(1); return true; }
    focusRun({
      back: '#grammar/check', items, src: 'gap', quick: true, skip: true, again: false, more, moreName: 'To be sure',
      head: '<p class="small kick">Answer fast. Nothing is marked until the end.</p>',
      onItem: (it, ok) => { ans[it.id] = ok; try { localStorage.setItem(GAP_KEY, JSON.stringify(draft)); } catch (e) { /* not kept */ } },
      done: r => { finish(r.mins); return null; },
    });
    return true;
  }
  function viewCheck(level) {
    const parts = gapParts();
    if (!parts.length) { location.replace('#grammar'); return; }
    if (level) { if (!gapRun(level)) location.replace('#grammar/check'); return; }
    const gap = gapOf(), draft = gapDraft(), size = x => `${plural(x.ps.length, 'question')}, about ${plural(x.mins, 'minute')}`;
    if (!gap) {
      const x = (draft && parts.find(y => y.l === draft.l)) || parts[0], got = draft ? Object.keys(draft.ans).length : 0;
      paint(`<div data-c="grammar"><p class="kick">The ${LEVEL[x.l][0].toLowerCase()} topics · ${size(x)}</p><h1>Find your gaps</h1></div>
        <section class="card" data-c="grammar"><ol class="stp"><li><span>One question for each topic, mixed. Sometimes a second one, to be sure.</span></li><li><span>Answer fast and look nothing up. If you do not know, tap "I don't know": a lucky guess hides a gap.</span></li><li><span>Nothing is marked while you answer. At the end you see which topics you know already and which to study first.</span></li></ol></section>
        <a class="btn" href="#grammar/check/${x.l}">${got ? `Continue the check · ${got} answered` : 'Start the check'}</a>
        <p class="small kick">One or two questions cannot prove that you know a topic. Every topic stays open, whatever the result.</p>`, {});
      return;
    }
    const asked = EN.grPath(GR()).filter(t => t.id in gap.k), study = asked.filter(t => gap.k[t.id] === 0), known = asked.filter(t => gap.k[t.id] === 1);
    const first = study.find(gOpen) || gNext(null), rest = parts.filter(x => !(gap.p || {})[x.l] || x.ps.some(y => !(y.t.id in gap.k)));
    paint(`<div data-c="grammar"><p class="kick">Checked on ${fmtDay(gap.d)}</p><h1>Your gaps</h1></div>
      <div class="tiles c2"><div class="tl"><b>${study.length}</b><span>${study.length === 1 ? 'topic' : 'topics'} to study</span></div><div class="tl"><b>${known.length}</b><span>${known.length === 1 ? 'looks' : 'look'} known</span></div></div>
      ${first ? `<a class="btn" href="#grammar/t/${first.id}">${study.includes(first) ? 'Start with' : 'Next topic'}: ${esc(tName(first))}</a>` : ''}
      ${study.length ? `<section class="card" style="gap:0" data-c="grammar"><h2>Study these first</h2><p class="small kick">In the order of your path.</p><div class="lst">${study.map(t => tRow(t, null, true)).join('')}</div></section>` : '<p class="msg good">You missed nothing here. The practice of a topic is harder than one question: try the mixed practice.</p>'}
      ${known.length ? `<details class="grp" data-c="grammar"><summary><span class="grow">Look known</span><span class="kick">${known.length}</span></summary><p class="small kick" style="margin:0 0 4px">Your path skips these. Open any that feels less than sure.</p><div class="lst">${known.map(t => tRow(t, null, true)).join('')}</div></details>` : ''}
      ${rest.map(x => `<a class="btn ghost" href="#grammar/check/${x.l}">Check the ${LEVEL[x.l][0].toLowerCase()} topics too · about ${plural(x.mins, 'minute')}</a>`).join('')}
      <p class="small kick">One or two questions cannot prove that you know a topic. <a href="#grammar/check/${parts[0].l}">Take the check again</a></p>`, {});
  }

  /* ----- the whole course on one page, to print; and the grammar words ----- */
  function viewSheet() {
    paint(`<div data-c="grammar"><p class="kick noprint">Every topic's one-line rule and its form table</p><h1>Grammar on one page</h1></div>
      <button type="button" class="btn ghost noprint" data-a="print">Print, or save as a PDF</button>
      <div class="sheet">${GR().groups.filter(g => g.topics.length).map(g => `<section class="shg"><h2>${esc(g.name)}</h2>${g.topics.map(t => `<article class="sh"><h3><a href="#grammar/t/${t.id}">${esc(tName(t))}</a>${t.name ? `<span> · ${esc(t.title)}</span>` : ''}</h3><p>${esc(t.hook || t.use)}</p>${t.uses ? `<p class="shw"><b>Use it for</b> ${esc(t.uses.join(' · '))}</p>` : ''}<div class="ftab${formWide(t) ? ' wide' : ''}">${t.form.map(r => `<span>${esc(r[0])}</span><span class="f">${esc(r[1])}</span><span class="x">${esc(r[2])}</span>`).join('')}</div></article>`).join('')}</section>`).join('')}</div>`, { print: () => window.print() });
  }
  function viewTerms(term) {
    const terms = GR().terms, keys = Object.keys(terms).sort((a, b) => a.localeCompare(b)), want = term ? decodeURIComponent(term) : '';
    paint(`<div data-c="grammar"><p class="kick">${keys.length} words. On a grammar page, tap a word with a dotted line to see it explained.</p><h1>Grammar words</h1></div>
      <section class="card" style="gap:0"><dl class="terms">${keys.map((k, i) => `<div id="tm${i}"${k === want ? ' class="hit"' : ''}><dt>${esc(k)}</dt><dd>${esc(terms[k])}</dd></div>`).join('')}</dl></section>`, {});
    const at = want ? $('tm' + keys.indexOf(want)) : null;
    if (at) setTimeout(() => { if (at.isConnected) at.scrollIntoView({ block: 'center' }); }, 60);
  }

  /* ----- a lesson's sentence pattern ----- */
  function viewPattern(day, sub) {
    const p = day.pattern, back = `#grammar/d/${day.n}`;
    if (sub === 'p') {
      focusRun({ back, items: p.drills, src: 'practice', head: `<p class="kick">${LESSONS ? `Lesson ${day.n} · ` : ''}${esc(p.name)}</p>`,
        onItem: (it, ok) => { if (!ok) { EN.bankAdd(P, it.id, today()); saveP(); } }, onFlag: it => { EN.bankDrop(P, it.id); saveP(); },
        done: r => `${doneHero(r, missLine(r))}<a class="btn" href="${back}">Back to the pattern</a><a class="btn ghost" href="#grammar">All grammar</a>` });
      return;
    }
    const R2 = PLAN.RELATED || { pattern: {} }, deeper = seeLinks(String(R2.pattern[p.id] || '').split(' ').filter(x => x.startsWith('t:'))), seen = new Set();
    paint(`<div data-c="grammar"><p class="kick">${LESSONS ? `Unit ${day.week} · lesson ${day.n}` : 'Sentence pattern'}</p><h1>${esc(p.name)}</h1></div>
      <section class="card fix2"><span class="tg" style="color:var(--bad)">Many say</span><span class="strike">${esc(p.wrong)}</span><span class="tg" style="color:var(--good)">Say</span>${exB(p.right, 'strong')}</section>
      <section class="card" id="anim"></section>
      ${timeCard(p)}
      <section class="card"><h2>The pattern</h2><ol class="points">${p.points.map(x => `<li>${rich(x, seen)}</li>`).join('')}</ol></section>
      <section class="card"><h2>${LESSONS ? `In the story of lesson ${day.n}` : 'In a story'}</h2><div class="exs2">${p.inText.map(x => exB(x)).join('')}</div><p class="small kick">${A.canListen ? 'Tap a line to hear it.' : ''}</p></section>
      <a class="btn" href="${back}/p">Practise it · ${p.drills.length} drills</a>
      ${deeper.length ? `<section class="card" style="gap:0"><div><p class="kick">The full topic</p><h2>Go deeper</h2></div>${seeRows(deeper)}</section>` : ''}
      <div class="two">${LESSONS ? `<a class="btn ghost" href="#day/${day.n}">The whole lesson</a>` : ''}<a class="btn ghost" href="#grammar">All grammar</a></div>`, Object.assign({ sayG: b => gHear(b, false, false) }, sayActs));
    EN.anim.frames($('anim'), p.anim);
    drawTime(p);
  }
  // Progress: how the grammar course stands, by level, once the learner has started it.
  function grammarCard() {
    const all = TOPICS(), ST = all.map(t => [t, gStat(t)]), gap = gapOf();
    if (!gap && !ST.some(x => x[1].seen)) return '';
    const done = x => x[1].done || gKnown(x[0]), strong = ST.filter(x => x[1].st === 'strong').length, rev = ST.filter(x => x[1].st === 'review').length, known = ST.filter(x => !x[1].done && gKnown(x[0])).length;
    const rows = all.some(t => t.v === 2) ? EN.GR_LEVELS.map(l => [LEVEL[l][0], ST.filter(x => EN.grLevel(x[0]) === l)]).filter(r => r[1].length) : [['Topics', ST]];
    const nx = gNext(null);
    return `<section class="card" style="gap:2px" data-c="grammar"><div class="between" style="padding-bottom:6px"><h2>Grammar course</h2><span class="kick">${[strong ? `${strong} strong` : '', known ? `${known} known from the check` : '', rev ? `${rev} to review` : ''].filter(Boolean).join(' · ') || 'started'}</span></div>
      ${rows.map(r => { const d = r[1].filter(done).length; return `<div class="prow"><b>${r[0]}</b>${bar(d, r[1].length)}<span>${d}/${r[1].length}</span></div>`; }).join('')}
      <a class="quiet" style="padding-top:8px" href="${nx ? `#grammar/t/${nx.id}` : '#grammar'}">${nx ? `Next topic: ${esc(tName(nx))}` : 'Open Grammar'} ${UI.chev}</a></section>`;
  }
  // One hit of a search in the grammar course: a topic, or a common mistake with its standard form.
  const grHitRow = h => (h.kind === 'topic'
    ? `<a class="step" data-c="grammar" href="#grammar/t/${h.t.id}"><span class="ic">${UI.grammar}</span><span class="grow"><b>${esc(tName(h.t))}</b><span>${esc(h.t.name ? h.t.title : h.t.use)}</span></span><span class="mn">Grammar</span></a>`
    : `<a class="step" data-c="grammar" href="#grammar/t/${h.t.id}/${h.kind === 'trap' ? 'm' + (h.i + 1) : h.step ? 's' + h.step : h.kind === 'rule' ? 'rules' : ''}"><span class="ic">${UI.grammar}</span><span class="grow"><span class="${h.habit ? '' : 'strike'}">${esc(h.wrong)}</span><b>${esc(h.kind === 'rule' ? h.note : h.right)}</b><span>${h.kind === 'rule' ? 'A rule' : h.habit ? 'A common habit' : 'A common mistake'} · ${esc(tName(h.t))}</span></span></a>`);
  // The search box of the Grammar page answers as you type: topics by name, common mistakes by the sentence itself.
  document.addEventListener('input', e => {
    if (e.target.id !== 'gq') return;
    const q = e.target.value.trim(), box = $('gfound'), syl = $('gsyl'); if (!box || !syl) return;
    const hits = q.length >= 2 ? EN.grFind(GR(), q, 8) : [];
    box.style.display = q.length < 2 ? 'none' : ''; syl.style.display = q.length < 2 ? '' : 'none';
    box.innerHTML = q.length < 2 ? '' : hits.length ? hits.map(grHitRow).join('') : `<p class="small kick">No topic or common mistake holds "${esc(q)}". Press Enter to search the whole course.</p>`;
  });
  function viewGrammar(a, b, c) {
    if (a === 'l') { if (!viewList(b)) location.replace('#lists'); return; }
    if (a === 't') { if (!viewTopic(b, c)) location.replace('#grammar'); return; }
    if (a === 'check') { viewCheck(b); return; }
    if (a === 'sheet') { viewSheet(); return; }
    if (a === 'terms') { viewTerms(b); return; }
    if (a === 'g') { if (!groupReview(Number(b))) location.replace('#grammar'); return; }
    if (a === 'mix') { mixedPractice(); return; }
    if (a === 'd' && EN.day(Number(b))) { viewPattern(EN.day(Number(b)), c); return; }
    if (a) { location.replace('#grammar'); return; }              // old pages (the day plan and its review days): the index holds it all
    const all = TOPICS(), ST = new Map(all.map(t => [t.id, gStat(t)])), gap = gapOf(), path = EN.grPath(GR()), parts = gapParts();
    const isDone = t => ST.get(t.id).done || gKnown(t);
    // Continue the topic whose practice was open last, if it is not finished; else the first open topic on the path.
    let last = null;
    for (let i = ANS.hist.length - 1; i >= 0 && i > ANS.hist.length - 500 && !last; i--) if (ANS.hist[i].src === 'topic') { const r = grRef(ANS.hist[i].id); last = r ? r.t : null; break; }
    const midway = path.find(t => { const g = t.steps && EN.grSteps(P, t); return g && g.count && g.next >= 0 && !ST.get(t.id).done; }), cont = last && !ST.get(last.id).done ? last : midway || null, nextT = cont || path.find(t => !isDone(t)) || null;
    const worked = Boolean(midway) || all.some(t => ST.get(t.id).seen), fresh = !gap && !worked && !skipped('gram') && parts.length > 0 && parts[0].ps.length >= 5;
    const dueG = all.reduce((n, t) => n + ST.get(t.id).due, 0), doneN = all.filter(isDone).length, strongN = all.filter(t => ST.get(t.id).st === 'strong').length;
    const levels = all.some(t => t.v === 2) ? EN.GR_LEVELS.map(l => ({ l, ts: path.filter(t => EN.grLevel(t) === l) })).filter(x => x.ts.length) : [];
    const hero = fresh
      ? `<section class="hero gr"><p class="hk">Start here · about ${plural(parts[0].mins, 'minute')}</p><h1>Find your gaps</h1><p class="hs">One question a topic. Then your path skips what you know already.</p><a class="btn" href="#grammar/check">Find my gaps</a>${nextT ? '<button type="button" class="hskip" data-a="skipGap">Skip it, start with the first topic</button>' : ''}</section>`
      : nextT ? `<section class="hero gr"><p class="hk">${cont ? 'Continue' : worked || gap ? 'Next on your path' : 'Start here'}${lvOf(nextT) ? ` · ${LEVEL[nextT.level][0].toLowerCase()}` : ''}</p><h1>${esc(tName(nextT))}</h1><p class="hs">${esc(nextT.name ? nextT.title : nextT.use)}</p><a class="btn" href="#grammar/t/${nextT.id}">${cont && cont.steps && EN.grSteps(P, cont).count && EN.grSteps(P, cont).next >= 0 ? `Continue: step ${EN.grSteps(P, cont).next + 1} of ${cont.steps.length}` : cont ? 'Continue the topic' : 'Open the topic'}</a></section>`
      : `<section class="hero gr"><p class="hk">Every topic on your path is practised or known</p><h1>Keep it sharp</h1><p class="hs">Fifteen mixed questions, with no hint of which rule is being tested.</p><a class="btn" href="#grammar/mix">Mixed practice</a></section>`;
    const known = gap ? Object.values(gap.k).filter(v => v === 1).length : 0, study = gap ? Object.values(gap.k).filter(v => v === 0).length : 0;
    const watch = diagWatch(), knownD = knownNow();
    const prow = (w, name, i) => {
      const days = [PLAN.dayOf(w.n, 2 * i + 1), PLAN.dayOf(w.n, 2 * i + 2)].map(EN.day).filter(Boolean), fx = w.fix[i];
      return `<div class="gp"><div class="between"><b>${esc(name)}</b>${watch.has(`${w.n}-${i}`) ? '<span class="tag on">watch</span>' : knownD.has(PLAN.dayOf(w.n, 2 * i + 1)) ? '<span class="tag ok">You know this</span>' : ''}</div>
        <span class="strike small">${esc(fx[0])}</span><span class="small">${esc(fx[1])}</span>
        ${days.length ? `<div class="glinks">${days.map(d => `<a href="#grammar/d/${d.n}">${LESSONS ? `Lesson ${d.n}: ` : ''}${esc(d.pattern.name)}</a>`).join('')}</div>` : ''}</div>`;
    };
    paint(`<div data-c="grammar"><p class="kick">${worked || gap ? `${doneN} of ${all.length} topics practised or known${strongN ? ` · ${strongN} strong` : ''}` : `${all.length} topics, each a full lesson, open in any order`}</p><h1>Grammar</h1></div>
      ${hero}
      ${levels.length ? `<div class="lvs" data-c="grammar">${levels.map(x => { const d = x.ts.filter(isDone).length; return `<div class="lvm"><span class="lv ${x.l}">${LEVEL[x.l][0]}</span><b>${d}<small> of ${x.ts.length}</small></b>${bar(d, x.ts.length)}<span class="small kick">${LEVEL[x.l][1]}</span></div>`; }).join('')}</div>` : ''}
      <div class="stepz">
        ${dueG ? `<button type="button" class="step" data-c="practice" data-a="review"><span class="ic">${UI.practice}</span><span class="grow"><b>Review · ${plural(dueG, 'grammar answer')} due</b><span>What you missed comes back until it stays right</span></span><span class="chev">${UI.chev}</span></button>` : ''}
        ${parts.length && !fresh ? stepRow('grammar', UI.search, 'Find your gaps', gap ? `Checked on ${fmtDay(gap.d)} · ${study} to study, ${known} ${known === 1 ? 'looks' : 'look'} known` : `About ${plural(parts[0].mins, 'minute')}: your path then skips what you know`, '#grammar/check') : ''}
        ${stepRow('grammar', UI.practice, 'Mixed practice · 15 questions', 'No hint of which rule is being tested, as in real speech', '#grammar/mix')}
      </div>
      <div class="sec"><h2>All topics</h2></div>
      <form class="search" onsubmit="return false"><input class="inp" id="gq" type="search" placeholder="A topic, or a sentence you doubt" aria-label="Search the grammar course: a topic, or a sentence you are not sure of" data-enter="gfind" ${NOFIX}><button type="button" data-a="gfind" aria-label="Search the whole course">${UI.search}</button></form>
      <div class="stepz" id="gfound" style="display:none" aria-live="polite"></div>
      <div class="gsyl" id="gsyl">${GR().groups.map((g, gi) => {
        const ts = (g.order || g.topics.map(t => t.id)).map(id => g.topics.find(t => t.id === id) || (g.coming || []).find(x => x.id === id)).filter(Boolean), real = ts.filter(t => t.title), dn = real.filter(isDone).length, rv = P[`hr.g${gi + 1}`];
        return `<details class="grp" data-c="grammar"${nextT && real.includes(nextT) ? ' open' : ''}><summary><span class="grow">${esc(g.name)}</span>${dn && dn === real.length ? `<span class="okt">${UI.check}</span>` : `<span class="kick">${dn ? `${dn} of ${real.length}` : plural(real.length, 'topic')}</span>`}</summary><div class="lst">${ts.map(t => (t.title ? tRow(t, ST.get(t.id)) : `<div><div class="grow"><b class="kick">${esc(t.name)}</b></div><span class="tag">coming</span></div>`)).join('')}${real.length > 1 ? `<a href="#grammar/g/${gi + 1}"><div class="grow"><b>Review the group</b><div class="small kick">Mixed questions from its ${real.length} topics${rv && rv.k ? ` · best ${rv.k[0]} of ${rv.k[1]}` : ''}</div></div><span class="chev">${UI.chev}</span></a>` : ''}</div></details>`;
      }).join('')}
      <div class="two"><a class="btn ghost" href="#grammar/sheet">Grammar on one page</a><a class="btn ghost" href="#grammar/terms">Grammar words</a></div></div>
      <div class="sec"><h2>Sentence patterns</h2></div>
      <p class="small kick">72 patterns, each from a common mistake.${watch.size ? ' "watch" marks what you missed in the first check.' : ''}</p>
      ${PLAN.STAGES.map(st => `<details class="grp" data-c="grammar"><summary><span class="grow">Stage ${st.n}: ${esc(st.name)}</span><span class="kick">units ${st.weeks[0]} to ${st.weeks[1]}</span></summary><div>
        ${PLAN.WEEKS.filter(w => w.n >= st.weeks[0] && w.n <= st.weeks[1]).map(w => `<div class="wk"><div class="hd"><span>Unit ${w.n}: ${esc(w.situation)}</span></div>${w.patterns.map((name, i) => prow(w, name, i)).join('')}</div>`).join('')}</div></details>`).join('')}`, {
      review: () => startReview(),
      skipGap: () => { skip('gram'); location.hash = `#grammar/t/${nextT.id}`; },
      gfind: () => { const q = $('gq').value.trim(); if (q.length >= 2) location.hash = '#find/' + encodeURIComponent(q); },
    });
  }
  /* Reference lists (js/lists.js): ten rows at a time, and the whole table. Progress is the unit q.<list>, k: [rows learnt, rows]. */
  const LISTS = () => EN.LISTS || [];
  const PER = 10;
  function viewList(id) {
    const l = LISTS().find(x => x.id === id); if (!l) return false;
    const rows = EN.listRows(l), st = P['q.' + l.id], done = Math.min(rows.length, st && st.k ? st.k[0] : 0);
    const batch = rows.slice(done, done + PER);
    const tr = r => `<div class="lrow" style="--c:${l.cols.length}">${r.map((c, i) => `<button type="button" class="${i === 0 ? 'k' : ''}" data-a="sayT" data-t="${esc(c.replace(/\(.*?\)/g, ''))}">${esc(c)}</button>`).join('')}</div>`;
    const head = `<div class="lrow hd" style="--c:${l.cols.length}">${l.cols.map(c => `<span>${esc(c)}</span>`).join('')}</div>`;
    const save = n => { P['q.' + l.id] = { s: true, d: (st && st.d) || today(), r: n >= rows.length, v: 0, n: null, t: 5, k: [Math.min(rows.length, n), rows.length] }; saveP(); };
    paint(`<div data-c="lists"><p class="kick">A list to know by heart · ${done} of ${rows.length} rows learnt</p><h1>${esc(l.name)}</h1></div>
      ${why1(`${l.about} ${l.how}`, 'lists')}
      <section class="card" data-c="lists"><div class="between"><h2>${batch.length ? `Rows ${done + 1} to ${done + batch.length}` : 'You have gone through the whole list'}</h2>${batch.length ? `<span class="kick">of ${rows.length}</span>` : ''}</div>
        ${batch.length ? `<div class="ltab">${head}${batch.map(tr).join('')}</div><div id="run"><button type="button" class="btn" data-a="go">${l.quiz ? 'I have said them aloud. Test me' : 'I have said them aloud'}</button></div>` : `<div id="run">${l.quiz ? '<button type="button" class="btn" data-a="mix">Test me on 15 from the whole list</button>' : ''}<button type="button" class="btn ghost" data-a="reset">Start the list again</button></div>`}
      </section>
      <details class="more"><summary>See the whole list</summary><div>${l.groups.map(g => `<div class="wk"><h3>${esc(g.name)}</h3>${g.note ? `<p class="small kick" style="margin:0 0 6px">${esc(g.note)}</p>` : ''}<div class="ltab">${head}${g.rows.map(tr).join('')}</div></div>`).join('')}</div></details>
      <a class="btn ghost" href="#lists">All lists</a>`, Object.assign({
      go: () => {
        if (!l.quiz) { save(done + batch.length); logIt({ slug: 'q.' + l.id, k: 'list', mins: 5 }); route(); return; }
        RUN = Runner($('run'), batch.map(r => EN.item(`ls.${l.id}.${rows.indexOf(r) + 1}`)), { label: 'Row', src: 'list', again: true,
          onItem: (it, ok) => { if (!ok) { EN.bankAdd(P, it.id, today()); saveP(); } },
          onEnd: r => { RUN = null; save(done + batch.length); logIt({ slug: 'q.' + l.id, k: 'list', mins: 5, right: r.right, total: r.total }); $('run').innerHTML = `<p class="msg good"><b>${r.right} of ${r.total}</b> right the first time. Next time: the next ${PER}.</p><button type="button" class="btn ghost" data-a="again">Continue</button>`; } });
      },
      mix: () => { RUN = Runner($('run'), pick(rows, 15).map(r => EN.item(`ls.${l.id}.${rows.indexOf(r) + 1}`)), { label: 'Row', src: 'list', again: true, onItem: (it, ok) => { if (!ok) { EN.bankAdd(P, it.id, today()); saveP(); } }, onEnd: r => { RUN = null; $('run').innerHTML = `<p class="msg good"><b>${r.right} of ${r.total}</b> right the first time.</p><button type="button" class="btn ghost" data-a="again">Continue</button>`; } }); },
      reset: () => { save(0); route(); },
      again: () => route(),
    }, sayActs));
    return true;
  }

  /* ---------------- Write: one writing task on its own page (#write/<lesson>, #write/c<unit>) ---------------- */
  function viewWrite(arg) {
    const cid = n => 't.c' + pad2(n);
    const m = /^c(\d+)$/.exec(arg || ''), W = m && EN.WEEKS[Number(m[1])], day = !m && arg ? EN.day(Number(arg)) : null;
    if (W && W.check) {
      paint(`<div><p class="kick">Unit ${W.n} · the longer piece</p><h1>${esc(W.check.piece.title)}</h1></div><div id="wtool"></div><a class="btn ghost" href="#path">All lessons</a>`, {});
      writeTool($('wtool'), W.check.piece, cid(W.n));
      return;
    }
    if (day && day.write) {
      paint(`<div><p class="kick">Lesson ${day.n} · ${esc(day.title)}</p><h1>${esc(day.write.title)}</h1></div><div id="wtool"></div><a class="btn ghost" href="#day/${day.n}">Back to lesson ${day.n}</a>`, {});
      writeTool($('wtool'), day.write, 't.' + day.id);
      return;
    }
    location.replace('#path');        // the old list of every writing task: each task lives in its lesson
  }

  function viewFirst() {
    const g = diagOf(), cur = resumable();
    paint(`<div><p class="kick">Once, before or beside lesson 1 · about 12 minutes</p><h1>The first check</h1></div>
      ${g ? `${diagHtml(g)}<p class="small kick">Taken on ${esc(fmtDay(g.d))}.</p>` : '<section class="card"><p>Forty-two quick questions on sentence patterns, work words and sounds, then one paragraph read aloud. It teaches nothing. It shows where you start, so that you can see the change later.</p><p class="small kick">Use earphones if you can: eight questions ask what you hear.</p></section>'}
      <button type="button" class="btn${g ? ' ghost' : ''}" data-a="go">${cur && cur.kind === 'diag' ? 'Continue the first check' : g ? 'Take it again' : 'Start the first check'}</button>`, {
      go: () => { if (cur && cur.kind === 'diag') resumeCur(cur); else startSession(1, 'diag'); },
    });
  }

  /* ---------------- One day, everything on one page ---------------- */
  // A build, upgrade or role-play item as a worked example: what is asked, and the model lines.
  function useHtml(it, i) {
    const n = `<span class="dn">${i + 1}</span>`, line = t => `<button type="button" class="link sayl" data-a="sayT" data-t="${esc(t)}">${esc(t)}</button>`;
    if (it.t === 'build') return `<div class="qa">${n}<div class="grow"><span class="small">Grow the sentence: ${esc(it.start)}</span>${it.steps.map(st => `<span class="small kick">+ ${esc(st.add)}</span><b>${esc(st.answers[0])}</b>`).join('')}<span class="small kick">${esc(it.why)}</span></div></div>`;
    if (it.t === 'upgrade') return `<div class="qa">${n}<div class="grow"><span class="small">${esc(it.ask)}</span><span class="kick">Before: ${esc(it.plain)}</span>${it.answers.slice(0, 3).map(a => `<b>${esc(a)}</b>`).join('')}<span class="small kick">${esc(it.why)}</span></div></div>`;
    return `<div class="qa">${n}<div class="grow"><span class="small">Role-play: ${esc(it.title)}. ${esc(it.scene)}</span><div class="tk rp">${it.turns.map(tn => `<div><small>${esc(it.who)}</small><button type="button" data-a="sayT" data-t="${esc(tn.they)}">${esc(tn.they)}</button></div><div class="r"><small>You: ${esc(tn.ask)}</small><button type="button" data-a="sayT" data-t="${esc(tn.model)}">${esc(tn.model)}</button></div>`).join('')}${it.end ? `<div><small>${esc(it.who)}</small><button type="button" data-a="sayT" data-t="${esc(it.end)}">${esc(it.end)}</button></div>` : ''}</div><span class="small kick">${esc(it.why)}</span></div></div>`;
  }
  // Where to go deeper from a lesson (plan.js RELATED): grammar topics, lists, book units.
  function relatedHtml(day) {
    const R2 = PLAN.RELATED || { pattern: {}, sound: {} }, ids = String(R2.pattern[day.pattern.id] || '').split(' ').filter(Boolean);
    String(R2.sound[day.sound.id] || '').split(' ').filter(Boolean).forEach(x => { const ref = /^[tlu]:/.test(x) ? x : 'u:' + x; if (!ids.includes(ref)) ids.push(ref); });
    const links = seeLinks(ids);
    return links.length ? `<section class="card" id="d-deeper"><div><p class="kick">Optional</p><h2>Go deeper</h2></div>${seeRows(links)}</section>` : '';
  }
  function viewDay(arg) {
    const day = EN.day(Number(arg));
    if (!day) { viewPath(); return; }
    const s = day.story, text = EN.parseStory(s), p = day.pattern, so = day.sound, def = so.def, sp = day.speak, wr = day.write;
    const cur = EN.currentDay(P), prev = EN.day(day.n - 1), nxt = EN.day(day.n + 1), done = EN.isDayDone(P, day.n), half = resumable();
    const going = half && half.kind === 'full' && half.day === day.n;
    const ask = it => it.t === 'fix' ? `<span class="strike">${esc(it.wrong)}</span>` : it.t === 'order' ? `Put in order: ${esc(it.tiles.join(' / '))}` : it.t === 'dictate' ? 'Listen and type' : it.t === 'place' ? `Add the missing word: ${esc(it.words.join(' '))}` : it.t === 'stress' ? `Strong part of "${esc(it.w)}"` : it.t === 'hear' ? `Listen: ${esc(it.options.join(' or '))}` : it.t === 'say' ? 'Say' : `${esc(it.q)}${it.options && !(it.q || '').includes('___') ? ` <span class="kick">(${esc(it.options.join(' / '))})</span>` : ''}`;
    const item = (it, i) => `<div class="qa"><span class="dn">${i + 1}</span><div class="grow"><span class="small">${ask(it)}</span><b class="an">${esc(it.t === 'say' ? it.text : EN.answerText(it))}</b>${it.why ? `<span class="small kick an">${esc(it.why)}</span>` : ''}</div></div>`;
    const frameText = line => line.map(x => typeof x === 'string' ? x : x.pick ? `[${x.options.join(' / ')}]` : `[${x.ph}]`).join('');
    let no = 0;
    const sec = (id, kick, title, body) => `<section class="card" id="${id}"><div><p class="kick">${++no} · ${kick}</p><h2>${esc(title)}</h2></div>${body}</section>`;
    const parts = [['d-story', 'Story'], ['d-pattern', 'Pattern'], ['d-drills', 'Drills']].concat(day.use ? [['d-use', 'Use it']] : [], [['d-words', 'Words'], ['d-sound', 'Sound']], wr ? [['d-write', 'Write']] : [], [['d-speak', 'Speak']]);
    const html = [
      `<div><p class="kick">Unit ${day.week} · lesson ${day.n} of ${EN.TOTAL_DAYS}${done ? ' · done' : ''}</p><h1>${esc(day.title)}</h1></div>`,
      knownNow().has(day.n) ? '<p class="msg good">You know this: you got this pattern right in the first check. In the session you may skip its lesson and drills.</p>' : '',
      going ? '<button type="button" class="btn" data-a="resume">Continue this lesson</button>' : !done && day.n === cur ? `<button type="button" class="btn" data-a="start">Start lesson ${day.n}</button>` : '',
      `<nav class="glinks">${parts.map(x => `<a href="#" data-a="jump" data-to="${x[0]}">${x[1]}</a>`).join('')}</nav>`,
      sec('d-story', 'Story and the paragraph to read aloud', s.title, `<p class="para tap" id="para">${text.words.map(w => `<span class="w" data-a="sent" data-s="${w.s}">${w.strong ? `<b>${esc(w.w)}</b>` : esc(w.w)} </span>`).join('')}</p>
        <p class="small kick">${A.canListen ? 'Tap a sentence to hear it. ' : ''}Bold words are said stronger.</p>
        <div class="lst">${s.questions.map(q => `<div><div class="grow"><span class="small">${esc(q.q)}</span><br><b>${esc(q.options[q.answer])}</b></div></div>`).join('')}</div>
        <a class="btn ghost" href="#read/${day.n}">Read it aloud and record</a>`),
      sec('d-pattern', 'Sentence pattern', p.name, `<div class="trap"><b class="small">Many say</b><span class="strike">${esc(p.wrong)}</span><b class="small">Say</b><b>${esc(p.right)}</b></div>
        <div id="anim"></div>
        ${timeCard(p, true)}
        <ul class="pts">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <div><span class="kick">In the story</span><div class="withs">${p.inText.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>`),
      sec('d-drills', 'The ten drills', 'Drills', `<div class="qas hideans" id="drillqs">${p.drills.map(item).join('')}</div><div class="two"><button type="button" class="btn ghost" data-a="ans" id="ansBtn">Show answers</button><a class="btn ghost" href="#grammar/d/${day.n}">Practise them</a></div>`),
      day.use ? sec('d-use', 'Use it', 'Put the pattern to work', `<div class="qas">${day.use.map((it, i) => useHtml(it, i)).join('')}</div><button type="button" class="btn ghost" data-a="useRun" id="useBtn">Do these tasks</button><div id="userun"></div>`) : '',
      `<div id="d-words"><p class="kick">${++no} · Five words from the story</p></div>`,
      day.words.map(wordHtml).join(''),
      sec('d-sound', `Sound · part ${so.part} of 3`, def.lead || def.name, `${def.kind === 'line' ? `<p>${esc(def.how)}</p><p class="small">${esc(def.feel)}</p><div class="lst">${def.lines.map(x => `<div><span class="grow" data-tune="${esc(x.text)}" data-end="${esc(x.end || '')}"></span></div>`).join('')}</div>` : def.kind === 'stress' ? `<p>${esc(def.how)}</p><p class="small">${esc(def.feel)}</p>` : ['a', 'b'].map(k => `<div class="gp"><b>${esc(def[k].label)}</b><span class="small">${esc(def[k].how)}</span><span class="small kick">${esc(def[k].feel)}</span><div class="withs">${def[k].words.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>`).join('')}
        <p class="small">${esc(so.tip)}</p>
        <div><span class="kick">In the story</span><div class="withs">${so.inText.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>
        <div class="qas">${so.pairs.concat(so.say || []).map(item).join('')}</div>`),
      wr ? sec('d-write', 'Writing', wr.title, `<p>${esc(wr.ask)}</p><div class="lst">${(wr.need || []).concat(wr.avoid || []).map(c => `<div><span class="small">${esc(c.label)}</span></div>`).join('')}</div>
        <details class="more"><summary>A model answer</summary><div><p>${esc(wr.model)}</p></div></details><a class="btn ghost" href="#write/${day.n}">Write it now</a>`) : '',
      sec('d-speak', 'Speaking', sp.title, `<p>${esc(sp.intro)}</p>
        ${sp.frames ? `<div class="lst">${sp.frames.map(l => `<div><b>${esc(frameText(l))}</b></div>`).join('')}</div>` : `<div class="lst">${sp.ask.map(q => `<div><div class="grow"><b>${esc(q.q)}</b><div class="small kick">${esc(q.yes)} / ${esc(q.no)}</div></div></div>`).join('')}</div>`}
        <div><span class="kick">Check yourself</span><ul class="pts">${sp.checklist.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
        <details class="more"><summary>A model answer</summary><div><p>${esc(sp.model)}</p></div></details>`),
      relatedHtml(day),
      `<div class="two">${prev ? `<a class="btn ghost" href="#day/${prev.n}">Lesson ${prev.n}</a>` : '<span></span>'}${nxt ? `<a class="btn ghost" href="#day/${nxt.n}">Lesson ${nxt.n}</a>` : '<span></span>'}</div>`,
    ];
    paint(html.join(''), Object.assign({
      start: () => startSession(day.n, 'full'),
      resume: () => resumeCur(half),
      ans: t => { const q = $('drillqs'), on = q.classList.toggle('hideans'); t.textContent = on ? 'Show answers' : 'Hide answers'; },
      sent: t => A.speak(text.sentences[Number(t.dataset.s)].plain),
      sayT: t => A.speak(t.dataset.t),
      useRun: () => { $('useBtn').remove(); RUN = Runner($('userun'), day.use, { label: 'Task', src: 'practice', onItem: (it, ok) => { if (!ok && it.t !== 'role') { EN.bankAdd(P, it.id, today()); saveP(); } }, onFlag: it => { EN.bankDrop(P, it.id); saveP(); }, onEnd: r => { RUN = null; $('userun').innerHTML = `<p class="msg good"><b>${r.right} of ${r.total}</b> right the first time.</p>`; } }); },
      jump: t => { const n = $(t.dataset.to); if (n) n.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); },
    }, wordActs));
    EN.anim.frames($('anim'), p.anim);
    drawTime(p);
    drawBeats();
    view.querySelectorAll('[data-tune]').forEach(n => EN.anim.line(n, n.dataset.tune, n.dataset.end));
  }

  // The end of a unit as rows of the Lessons list: the test, the diary take, the talk, the mission.
  function endRow(x) {
    const st = x.done ? `<span class="okt">${UI.check}</span>` : x.skip ? '<span class="tag">skipped</span>' : '';
    const open = unitLessonsDone(x.w);
    if (x.k === 'test') {
      const r = P[EN.checkKey(x.w)], sub = x.done && r.k ? `${r.k[0]} of ${r.k[1]} right` : open ? 'A mixed test, the first paragraph again, one longer piece' : 'Opens when the six lessons are done';
      const inner = `<span class="dn t">T</span><div class="grow"><b>Unit ${x.w} test</b><div class="small kick">${esc(sub)}</div></div>${st}`;
      return open && !x.done ? `<button type="button" data-a="go" data-k="test" data-w="${x.w}">${inner}</button>` : x.done && noteOf('t.c' + pad2(x.w)) ? `<a href="#write/c${x.w}">${inner}</a>` : `<div>${inner}</div>`;
    }
    if (x.k === 'diary') { const pt = diaryPts().find(y => y.id === x.id); return `<a href="#diary${x.done || diaryOpen(pt) ? '/' + x.id : ''}"><span class="dn t">${CI.diary}</span><div class="grow"><b>Voice diary</b><div class="small kick">One minute, side by side with your first take</div></div>${st}</a>`; }
    if (x.k === 'talk') return `<a href="#talk/${x.id}"><span class="dn t">${UI.talk}</span><div class="grow"><b>Unit ${x.w} talk</b><div class="small kick">10 minutes with ChatGPT or Claude</div></div>${st}</a>`;
    const m = missionOf(x.w);
    return `<a href="#mission/${x.w}"><span class="dn t">${CI.mission}</span><div class="grow"><b>Mission: ${esc(m.title)}</b><div class="small kick">${esc(missionNote(x.w) ? `"${missionNote(x.w)}"` : 'One small real task')}</div></div>${st}</a>`;
  }
  function viewPath() {
    const n = EN.currentDay(P), known = knownNow(), cu = n ? unitOf(n) : 24, c = EN.counts(P, today());
    paint(`<div data-c="lesson"><p class="kick">144 lessons in 24 units · ${c.days} done</p><h1>Lessons</h1><p class="small">Learn what to say at work, one situation at a time.</p></div>
      ${bar(c.days, EN.TOTAL_DAYS)}
      <details class="grp" data-c="lesson"${c.days ? '' : ' open'}><summary><span class="grow"><b>What a lesson does for you</b></span></summary>
        <p class="small">Each lesson gives you one thing you can say. Lesson 1 is about saying who you are. Many people say "Myself Vikram. I am developer." By the end you say: "I'm Vikram. I'm a developer."</p>
        <ol class="points"><li><b>Read</b> a short story where people say it.</li><li><b>Learn</b> the one pattern behind it.</li><li><b>Practise</b> it, with five words and one sound.</li><li><b>Say and write</b> it about yourself.</li></ol>
        <p class="small">About 20 minutes. Go in order. For one rule explained in full, open <a href="#grammar">Grammar</a>.</p></details>
      ${PLAN.STAGES.map(st => `<div class="sec"><h2>Stage ${st.n}: ${esc(st.name)}</h2></div>
        ${PLAN.WEEKS.filter(w => w.n >= st.weeks[0] && w.n <= st.weeks[1]).map(w => {
          const days = [1, 2, 3, 4, 5, 6].map(d => PLAN.dayOf(w.n, d)), dn = days.filter(d => EN.isDayDone(P, d)).length, end = unitEnd(w.n), all = dn === 6 && end.every(x => x.done || x.skip);
          const rows = days.map(d => {
            const day = EN.day(d);
            const mark = EN.isDayDone(P, d) ? `<span class="okt">${UI.check}</span>` : d === n ? '<span class="tag on">next</span>' : known.has(d) ? '<span class="tag ok">You know this</span>' : '';
            return day ? `<a href="#day/${d}"><span class="dn">${d}</span><div class="grow"><b>${esc(day.title)}</b><div class="small kick one">${esc(day.pattern.right)}</div></div>${mark}</a>`
              : `<div><span class="dn">${d}</span><div class="grow small kick">Being written</div></div>`;
          }).join('');
          return `<details class="grp unit" data-c="lesson"${w.n === cu ? ' open' : ''}><summary><span class="un">${w.n}</span><span class="grow"><b>${esc(w.situation)}</b><span class="small kick">${all ? 'Done' : dn === 6 ? `Lessons done · ${plural(end.filter(x => !x.done && !x.skip).length, 'part')} still open` : dn ? `${dn} of 6 lessons` : `Lessons ${days[0]} to ${days[5]}`}</span></span>${all ? `<span class="okt">${UI.check}</span>` : ''}</summary>
            <div class="lst days">${rows}${end.map(endRow).join('')}</div></details>`;
        }).join('')}`).join('')}
      <p class="small kick">What 24 units can do: the 72 patterns behind most mistakes come out right, about 700 work words and phrases are yours to use, and you have your own script for about 25 work situations. It will not make you sound like a native speaker. Free conversation grows by talking, which is what the talks are for.</p>`, seqActs());
  }

  const ownStory = raw => {
    const text = String(raw || '').replace(/\s+/g, ' ').trim().replace(/[*|]/g, '');
    const sentences = (text.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || []).map(s => s.trim().replace(/([,;:])\s+/g, '$1 | ')).filter(Boolean);
    return { title: 'My own text', names: [], text: sentences };
  };
  // The key to the respelling hints (WENZ-day) used by the grammar comparisons and the passages. One tap to open; closed by default.
  const PR_KEY = '<details class="prkey"><summary>How to read the sound hints</summary><p class="small"><b>CAPITALS</b> are the strong part. <b>uh</b> is the weak vowel in "about". <b>UR</b> is the vowel in "work". <b>U</b> is the vowel in "cup". <b>uu</b> is the vowel in "good". <b>dh</b> is the buzzing th in "this". There is no r after a vowel: "car" is KAH.</p></details>';
  function viewRead(arg, arg2) {
    const tool = (title, kick, story, key, unit, back) => {
      paint(`<div data-c="read"><p class="kick">${esc(kick)}</p><h1>${esc(title)}</h1></div><div id="tool"></div>${back || ''}`, {});
      readTool($('tool'), story, key, { unit });
    };
    if (arg === 'own') {
      const story = ownStory(store.get('english.own', ''));
      if (story.text.length) { tool('My own text', 'Pauses are marked at commas and at the end of sentences.', story, 'own.read', 'own'); return; }
    }
    if (arg === 'plan') { location.replace('#read'); return; }        // the old day plan: the order of the list is the plan
    const cols = EN.PASSAGES || [], last = {}; LOG.hist.forEach(e => { if (e.k === 'read') last[e.slug] = e; });
    // The collections take turns, so that the next passage mixes sounds, work, interviews, confidence, ideas and life.
    const order = []; for (let i = 0; cols.some(c => c.passages[i]); i++) cols.forEach(c => { if (c.passages[i]) order.push({ c, x: c.passages[i] }); });
    const pdone = x => Boolean(last['p.' + x.id]);
    if (arg === 'p') {
      const hit = order.find(o => o.x.id === arg2);
      if (hit) {
        const x = hit.x, k = order.indexOf(hit), nxt = order[k + 1];
        paint(`<div data-c="read"><p class="kick">${esc(hit.c.name)} · passage ${k + 1} of ${order.length} · ${x.text.join(' ').split(/\s+/).length} words</p><h1>${esc(x.title)}</h1></div>
          <details class="more"><summary>How to read this</summary><div><p><b>What it trains.</b> ${esc(x.focus)}</p><p style="margin-top:6px"><b>How.</b> ${esc(x.tip)}</p></div></details>
          <div class="hards">${x.hard.map(h => `<button type="button" class="pick" data-a="hearW" data-t="${esc(h.w)}">${esc(h.w)} <span class="small kick">${esc(h.pr)}</span></button>`).join('')}</div>${x.hard.length ? PR_KEY : ''}
          <div id="tool"></div>
          ${nxt ? `<a class="btn ghost" href="#read/p/${nxt.x.id}">Next: ${esc(nxt.x.title)}</a>` : ''}`, Object.assign({}, sayActs));
        readTool($('tool'), ownStory(x.text.join('\n\n')), `p.${x.id}.read`, { unit: 'p.' + x.id });
        return;
      }
    }
    const day = arg && EN.day(Number(arg));
    if (day && (EN.isDayDone(P, day.n) || day.n === EN.currentDay(P))) { tool(day.story.title, `Lesson ${day.n} · pause at each | mark, say the bold words stronger`, day.story, `${day.id}.read`, EN.dayKey(day.n), `<a class="btn ghost" href="#day/${day.n}">Back to lesson ${day.n}</a>`); return; }
    const cur = EN.currentDay(P), list = Object.values(EN.DAYS).filter(d => EN.isDayDone(P, d.n) || d.n === cur).sort((a, b) => b.n - a.n);
    const nextP = order.find(o => !pdone(o.x)), readN = order.filter(o => pdone(o.x)).length;
    const lastOf = e => (e && e.wpm ? ` · last time ${e.u === null || e.u === undefined ? '' : e.u + '% understood, '}${e.wpm} words a minute` : '');
    paint(`<div data-c="read"><p class="kick">${readN} of ${order.length} passages read</p><h1>Read aloud</h1></div>
      <p class="small kick">Longer passages to train your voice. Read them in any order.</p>
      ${nextP ? `<div class="stepz">${stepRow('read', UI.read, `Next passage: ${nextP.x.title}`, `${nextP.c.name} · ${nextP.x.text.join(' ').split(/\s+/).length} words`, `#read/p/${nextP.x.id}`)}</div>` : ''}
      ${cols.map(c => { const k = c.passages.filter(pdone).length; return `<details class="grp" data-c="read"><summary><span class="grow">${esc(c.name)}</span>${k === c.passages.length ? `<span class="okt">${UI.check}</span>` : `<span class="kick">${k ? `${k} of ${c.passages.length}` : c.passages.length}</span>`}</summary><p class="small kick" style="margin:0 0 4px">${esc(c.about)}</p><div class="lst">${c.passages.map(x => { const e = last['p.' + x.id]; return `<a href="#read/p/${x.id}"><div class="grow"><b>${esc(x.title)}</b><div class="small kick">${x.text.join(' ').split(/\s+/).length} words${lastOf(e)}</div></div>${e ? `<span class="okt">${UI.check}</span>` : `<span class="chev">${UI.chev}</span>`}</a>`; }).join('')}</div></details>`; }).join('')}
      ${LESSONS && list.length ? `<details class="grp" data-c="lesson"><summary><span class="grow">Lesson paragraphs</span><span class="kick">${list.length}</span></summary><div class="lst">${list.map(d => { const e = last[EN.dayKey(d.n)]; return `<a href="#read/${d.n}"><div class="grow"><b>${esc(d.story.title)}</b><div class="small kick">Lesson ${d.n} · ${EN.parseStory(d.story).words.length} words${lastOf(e)}</div></div><span class="chev">${UI.chev}</span></a>`; }).join('')}</div></details>` : ''}
      <details class="grp" data-c="read"><summary><span class="grow">Practise my own text</span></summary><p class="small kick" style="margin:0">Paste what you must say soon: a stand-up update, a demo opening, an email. It stays on this device.</p>
        <textarea class="inp wide" id="own" rows="5" placeholder="Paste or type your text here" ${NOFIX}>${esc(store.get('english.own', ''))}</textarea>
        <button type="button" class="btn ghost" data-a="own">Practise this text</button></details>`, {
      own: () => { const v = $('own').value.trim(); if (!v) return; try { localStorage.setItem('english.own', JSON.stringify(v.slice(0, 3000))); } catch (e) { /* not kept */ } location.hash = '#read/own'; },
    });
  }

  /* ---------------- Words (2026-12-27, the owner's design) ----------------
     #words            All words: every word and phrase, with search and filters
     #words/mine       My words: a numbered list. "Give me 5 words" adds five new ones from different topics; each press adds five
     #words/revise     five old words, one at a time, weakest first
     #words/progress   what is learnt, by topic
     #words/w/<id>     All words with one word open (search leads here)
     Nothing here is shown by day. The words come from the database (js/vocab.js, EN.setVocab). What the learner does is
     saved as units, so it reaches the database through sync:
       w.<id>     learning or learnt; kn: 1 known without learning; g: its number in My words; x: times forgotten
       my.<id>    a word the learner added: { w, m, x, l, t, at }      rm.<id>   a removed word: { at, w: its w.<id>, to put back }
       sn.<id>    (a note) the learner's own sentence */
  const wst = id => { const st = P['w.' + id]; return st && st.s ? st : null; };
  const sayActs = { sayT: t => A.speak(t.dataset.t), hearW: t => A.speak(t.dataset.t, { model: true }) };
  const TAGS = { Easy: 'Easy', Medium: 'Medium', Hard: 'Hard', ok: 'fine at work', casual: 'friends only', avoid: 'not at work' };
  const VOC = () => EN.VOCAB || [], LV = { 1: 'Must know', 2: 'Useful', 3: 'Advanced' }, FIVE = 5;
  const VW = { q: '', tp: '', st: '', lv: 0, n: 60, open: '', pen: '', from: '', top: null, form: null, rev: null, undo: null, slow: '' };
  const vState = id => { const st = wst(id); return !st ? 'new' : st.kn || st.r || st.v >= 3 ? 'know' : 'learn'; };
  const vMean = w => { const t = String(w.m || w.means || ''); return w.list === 'global' || w.say ? `Say "${w.say}". ${t}` : t; };
  const isGone = id => Boolean(P['rm.' + id] && P['rm.' + id].at);
  const myWord = id => { const r = P['my.' + id]; return r && r.w && r.m ? r : null; };
  const addMyWords = () => Object.keys(P).filter(u => u.startsWith('my.') && myWord(u.slice(3))).forEach(u => EN.addMine(u.slice(3), myWord(u.slice(3))));
  // Every word of a list: the learner's own first, newest on top, then those of the database. gone: the removed ones instead.
  const vAll = (l, gone) => {
    const own = Object.keys(P).filter(u => u.startsWith('my.')).map(u => ({ id: u.slice(3), r: myWord(u.slice(3)) })).filter(x => x.r && x.r.l === l.id && !l.items.some(y => y.id === x.id))
      .sort((a, b) => (b.r.at || 0) - (a.r.at || 0)).map(x => ({ id: x.id, topic: l.topics[x.r.t] ? x.r.t : 0, level: 1, mine: true, w: { id: x.id, w: x.r.w, m: x.r.m, ex: x.r.x ? [x.r.x] : [] } }));
    return own.concat(l.items).filter(x => isGone(x.id) === Boolean(gone));
  };
  const vFlat = gone => VOC().flatMap(l => vAll(l, gone).map(x => Object.assign({ l, tn: l.topics[x.topic] || '' }, x)));
  const wordTotals = () => { const ids = VOC().flatMap(l => vAll(l)); return { all: ids.length, started: ids.filter(x => wst(x.id)).length }; };
  const wMain = w => w.say || w.w, wPlain = w => wMain(w).replace(/,? ?\.\.\.\??/g, '').trim();
  // Where the word stands in a sentence, in any of its forms: [start, text], or null.
  const wFind = (w, t) => {
    for (const f of [w.f, wPlain(w), w.w].filter(Boolean)) { const m = new RegExp(`(^|[^A-Za-z])(${f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:s|es|d|ed|ing|ly)?)(?![A-Za-z])`, 'i').exec(t); if (m) return [m.index + m[1].length, m[2]]; }
    return null;
  };
  const wCut = (w, t, f) => { const r = wFind(w, t); return r ? esc(t.slice(0, r[0])) + f(r[1]) + esc(t.slice(r[0] + r[1].length)) : ''; };
  const wBold = (w, t) => wCut(w, t, x => `<b>${esc(x)}</b>`) || esc(t);
  // My words, in the order they were given; words started before this page had numbers come first, by date.
  const vMine = () => vFlat().filter(x => { const st = wst(x.id); return st && (st.g || !st.kn); }).sort((a, b) => { const p = wst(a.id), q = wst(b.id); return (p.g || 0) - (q.g || 0) || String(p.d || '').localeCompare(String(q.d || '')); });
  // New words: never started, must-know first, each from another topic than the last ones.
  function vPick(n, skip) {
    const [lid, tn] = (VW.from || 'words|').split('|'), left = vFlat().filter(x => !wst(x.id) && x.id !== skip && x.l.id === lid && (!tn || x.tn === tn)).sort((a, b) => a.level - b.level), by = new Map();
    left.forEach(x => { if (!by.has(x.tn)) by.set(x.tn, []); by.get(x.tn).push(x); });
    const last = vMine().slice(-6).map(x => x.tn), q = [...by.entries()].sort((a, b) => last.lastIndexOf(a[0]) - last.lastIndexOf(b[0])).map(x => x[1]), out = [];
    while (out.length < n && q.some(x => x.length)) for (const x of q) if (x.length && out.length < n) out.push(x.shift());
    return out;
  }
  // Old words to revise: due first, then the weakest; one already answered today comes last.
  const vOld = () => vFlat().filter(x => { const st = wst(x.id); return st && !st.kn && !st.r; }).sort((a, b) => {
    const p = wst(a.id), q = wst(b.id), t = today(), k = s => (s.l === t ? 2 : R.isDue(s, t) ? 0 : 1);
    return k(p) - k(q) || (p.v || 0) - (q.v || 0) || String(p.l || p.d || '').localeCompare(String(q.l || q.d || ''));
  });
  const WI = { copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/>') };
  const HINT = { Work: 'about your work', 'Daily life': 'about your week', 'Confident speaking': 'giving an opinion', 'People and feelings': 'about someone you know', Home: 'about your home', 'Books and stories': 'about a film or a place' };
  function viewWords(a, b) {
    const PAGES = { '': 'All words', mine: 'My words', revise: 'Revise', progress: 'Progress' };
    if (a === 'w' && b) { const x = vFlat().find(y => y.id === b); if (x) Object.assign(VW, { q: x.w.w, tp: '', st: '', lv: 0, n: 60, open: b, pen: '', form: null }); if (x || VOC().length) { location.replace('#words'); return; } a = ''; }
    if (a === 'phrases') { Object.assign(VW, { tp: 'phrases|', q: '', st: '', lv: 0, open: '' }); location.replace('#words'); return; }
    if (a && !PAGES[a]) { location.replace('#words'); return; }                       // old links to sets and plans
    const page = a || '';
    VW.pen = ''; if (page !== 'mine') VW.top = null; if (!VW.keep) VW.rev = null; VW.keep = false; VW.undo = null;
    const units = (...us) => { const old = {}; us.forEach(u => { old[u] = P[u] ? JSON.stringify(P[u]) : null; }); return old; };
    const say = (text, old) => { VW.undo = old || null; const e = $('vsay'); if (!e) return; e.innerHTML = `<span>${esc(text)}</span>${old ? '<button type="button" data-a="undo">Undo</button>' : ''}`; e.hidden = false; clearTimeout(VW.tt); VW.tt = setTimeout(() => { e.hidden = true; }, old ? 6000 : 2200); };
    const hear = w => `<button type="button" class="wi hear" data-a="hear" data-t="${esc(wPlain(w))}" aria-label="Hear ${esc(wPlain(w))}" title="Hear it. Tap again for slow">${UI.sounds}</button>`;
    const ib = (act, id, icon, t) => `<button type="button" class="wi" data-a="${act}" data-w="${id}" aria-label="${t}" title="${t}">${icon}</button>`;
    const tb = (act, id, t) => `<button type="button" class="wa" data-a="${act}" data-w="${id}">${t}</button>`;
    const mean = (x, topic) => `<p>${x.w.say ? `Say this, not "${esc(x.w.w)}". ` : ''}${esc(EN.cap(String(x.w.m)))}${topic ? ` <span class="wtp">${esc(x.tn)}</span>` : ''}</p>${x.w.ex[0] ? `<p class="wx">${wBold(x.w, x.w.ex[0])}</p>` : ''}`;
    const fb = (x, t) => (!t.trim() ? ['', ''] : wFind(x.w, t) ? ['good', 'Saved'] : ['', `Saved. Try to use "${esc(wPlain(x.w))}" in it.`]);
    const pen = x => {
      const t = noteOf('sn.' + x.id);
      if (VW.pen === x.id) { const [c, m] = fb(x, t); return `<div class="wp"><input class="inp wide" id="wown" data-w="${x.id}" data-enter="pen" maxlength="300" ${NOFIX} aria-label="Your own sentence with ${esc(wPlain(x.w))}" placeholder="One sentence ${HINT[x.tn] || 'you would really say'}" value="${esc(t)}"><p class="wg ${c}" id="wg" role="status">${m}</p></div>`; }
      return t ? `<div class="wp"><button type="button" class="wmy" data-a="pen" data-w="${x.id}" aria-label="Change your sentence">${wBold(x.w, t)}</button></div>` : '';
    };
    const fromSel = () => `<select class="inp" id="wfrom" aria-label="Topic of the new words">${VOC().map(l => `<option value="${l.id === 'words' ? '' : l.id + '|'}"${VW.from === (l.id === 'words' ? '' : l.id + '|') ? ' selected' : ''}>${l.id === 'words' ? 'Any topic' : 'Any phrase'}</option>${l.topics.map(t => `<option value="${esc(l.id + '|' + t)}"${VW.from === l.id + '|' + t ? ' selected' : ''}>${esc(t)}</option>`).join('')}`).join('')}</select>`;
    const giveBar = more => `<button type="button" class="btn" data-a="give">Give me 5 ${more ? 'more' : 'words'}</button>${fromSel()}`;

    /* ---- All words ---- */
    const hits = () => {
      const f = VW, q = f.q.trim().toLowerCase(), [lid, tn] = f.tp.split('|');
      const out = vFlat(f.st === 'gone').filter(x => (!q || x.w.w.toLowerCase().includes(q) || vMean(x.w).toLowerCase().includes(q)) && (!lid || x.l.id === lid) && (!tn || x.tn === tn) && (!f.lv || x.level === f.lv)
        && (!f.st || f.st === 'gone' || (f.st === 'mine' ? x.mine : f.st === 'sent' ? noteOf('sn.' + x.id) : vState(x.id) === f.st)));
      return q ? out.sort((p, r) => r.w.w.toLowerCase().startsWith(q) - p.w.w.toLowerCase().startsWith(q)) : out;
    };
    const DOT = { new: ['', 'New'], learn: ['learn', 'Learning'], know: ['know', 'Learnt'] };
    const more = x => {
      const s = vState(x.id), w = x.w, gone = isGone(x.id);
      return `<div class="wbox">${mean(x)}${w.ex.slice(1).map(e => `<p class="wx">${wBold(w, e)}</p>`).join('')}${w.note ? `<p class="wn">${esc(w.note)}</p>` : ''}<p class="wn">${[x.mine ? 'Added by you' : esc(x.tn), LV[x.level], w.use ? esc(EN.cap(TAGS[w.use])) : '', w.pr ? `Sound: ${esc(w.pr)}` : ''].filter(Boolean).join(' · ')}</p>${pen(x)}
        <div class="wacts">${gone ? tb('back', x.id, 'Put it back') : `${VW.pen === x.id ? tb('pen', x.id, 'Done') : noteOf('sn.' + x.id) ? '' : tb('pen', x.id, 'Write a sentence')}${s === 'new' ? tb('learn', x.id, 'Learn it') : ''}${s === 'know' ? tb('again', x.id, 'Learn it again') : tb('knew', x.id, 'I know it')}${tb('copy', x.id, 'Copy')}${x.mine ? tb('edit', x.id, 'Edit') : ''}${tb('gone', x.id, 'Remove')}`}</div></div>`;
    };
    const row = x => {
      const o = VW.open === x.id, [c, name] = DOT[vState(x.id)];
      return `<div class="wrow${o ? ' on' : ''}"><button type="button" class="wo" data-a="open" data-w="${x.id}" aria-expanded="${o}"><span class="vd ${c}" role="img" aria-label="${name}" title="${name}">${c === 'know' ? UI.check : ''}</span><b>${esc(x.w.w)}</b><span class="wm">${esc(vMean(x.w))}</span><span class="wc">${x.mine ? 'Yours' : esc(x.tn)}</span><span class="wl l${x.level}">${LV[x.level] || ''}</span></button>${hear(x.w)}${o ? more(x) : ''}</div>`;
    };
    const rows = () => {
      const e = $('wrows'); if (!e) return; const h = hits();
      e.innerHTML = `<p class="wcount" role="status">${n0(h.length)} ${h.length === 1 ? 'word' : 'words'}</p>${h.length ? `<div class="wtab">${h.slice(0, VW.n).map(row).join('')}</div>${h.length > VW.n ? '<button type="button" class="wa" id="wmore" data-a="more">Show more</button>' : ''}` : `<p class="msg">${VW.st === 'mine' ? 'You have not added a word yet.' : VW.st === 'gone' ? 'Nothing is removed.' : 'No word fits. Change a filter or the search.'}</p>`}`;
      // The list goes on by itself while the reader scrolls: every word is shown.
      const m = $('wmore'); if (m && self.IntersectionObserver) { const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; io.disconnect(); if (m.isConnected) { VW.n += 60; rows(); } }, { rootMargin: '900px' }); io.observe(m); }
    };
    const form = () => {
      const f = VW.form; if (!f) return '';
      const r = f.id ? myWord(f.id) : { w: VW.q.trim(), m: '', x: '', l: 'words', t: 0 };
      return `<section class="wform"><h2>${f.id ? `Edit "${esc(r.w)}"` : 'Add a word or phrase'}</h2>${f.id ? '' : `<input class="inp wide" id="aw" maxlength="60" placeholder="Word or phrase" aria-label="Word or phrase" value="${esc(r.w)}" ${NOFIX}>`}
        <input class="inp wide" id="am" maxlength="200" placeholder="Meaning" aria-label="Meaning" value="${esc(r.m)}" ${NOFIX}><input class="inp wide" id="ax" maxlength="300" placeholder="A sentence with it (optional)" aria-label="A sentence with it" value="${esc(r.x || '')}" ${NOFIX}>
        <select class="inp wide" id="at" aria-label="Topic">${VOC().map(l => l.topics.map((t, k) => `<option value="${l.id}|${k}"${r.l === l.id && r.t === k ? ' selected' : ''}>${esc(t)}</option>`).join('')).join('')}</select>
        <p class="msg bad" id="aerr" role="alert" hidden></p><div class="two"><button type="button" class="btn ghost" data-a="cancel">Cancel</button><button type="button" class="btn" data-a="save">Save</button></div></section>`;
    };
    const opt = (list, v) => list.map(([k, t]) => `<option value="${esc(String(k))}"${String(v) === String(k) ? ' selected' : ''}>${esc(t)}</option>`).join('');
    const tally = () => { const all = vFlat(), k = all.filter(x => vState(x.id) === 'know').length, l = all.filter(x => vState(x.id) === 'learn').length; return { all: all.length, k, l }; };
    const track = (k, l, n) => `<span class="wbar2" aria-hidden="true"><i style="width:${n ? k / n * 100 : 0}%"></i><i class="l" style="width:${n ? l / n * 100 : 0}%"></i></span>`;
    const sum = () => { const c = tally(); return `<p><b>${n0(c.k)}</b> learnt <b>${n0(c.l)}</b> learning <b>${n0(c.all - c.k - c.l)}</b> new</p>${track(c.k, c.l, c.all)}`; };
    const viewAll = () => `<div class="wsum" id="wsum">${sum()}</div>
      <div class="wf"><input class="inp" id="vq" type="search" placeholder="Search a word or a meaning" aria-label="Search" value="${esc(VW.q)}" ${NOFIX}><button type="button" class="btn ghost" data-a="add">Add</button>
      <select class="inp" id="vtp" aria-label="Topic">${opt([['', 'Topic']].concat(VOC().flatMap(l => [[l.id + '|', `All ${l.name.toLowerCase()}`]].concat(l.topics.filter(t => t !== l.name).map(t => [l.id + '|' + t, t])))), VW.tp)}</select>
      <select class="inp" id="vst" aria-label="Status">${opt([['', 'Status'], ['new', 'New'], ['learn', 'Learning'], ['know', 'Learnt'], ['sent', 'My sentences'], ['mine', 'Added by me'], ['gone', 'Removed']], VW.st)}</select>
      <select class="inp" id="vlv" aria-label="Level">${opt([[0, 'Level'], [1, LV[1]], [2, LV[2]], [3, LV[3]]], VW.lv)}</select></div><div id="wform">${form()}</div><div id="wrows"></div>`;

    /* ---- My words ---- */
    const viewMine = () => {
      const all = vMine(), last = Math.max(0, Math.ceil(all.length / FIVE) * FIVE - FIVE);
      if (VW.top === null || VW.top > last) VW.top = VW.jump ? Math.floor((VW.jump - 1) / FIVE) * FIVE : Math.max(0, last - (all.length % FIVE ? FIVE : 0));   // a part of a five comes with the five before it
      if (!all.length) return '<div class="wcard"><p class="wask">Five new words, whenever you want them.</p><p class="kick">Each time you press the button, five more are added here.</p></div>';
      let h = VW.top ? `<button type="button" class="wa" data-a="before">Show ${plural(VW.top, 'earlier word')}</button>` : '';
      for (let i = VW.top; i < all.length; i += FIVE) h += `<div class="w5">${all.slice(i, i + FIVE).map((x, k) => `<div class="wn5" id="wn${i + k + 1}"><span class="no">${i + k + 1}</span><b class="ww">${esc(wMain(x.w))}</b><div class="wis">${hear(x.w)}${ib('pen', x.id, ICON.write, 'Write your own sentence')}${ib('copy', x.id, WI.copy, 'Copy')}${ib('know', x.id, UI.check, 'I know it, give me another')}</div><div class="wme">${mean(x, true)}</div>${pen(x)}</div>`).join('')}</div>`;
      return h;
    };

    /* ---- Revise ---- */
    const viewRev = () => {
      const V = VW.rev;
      if (!V) { const n = Math.min(FIVE, vOld().length); return `<div class="wcard"><p class="wbig">${n ? plural(n, 'old word') : 'Nothing yet'}</p><p class="wask kick">${n ? 'Read the sentence, remember the word.' : 'Take five new words first.'}</p></div>`; }
      if (V.done) return `<div class="wcard"><p class="wbig">${V.ok} of ${V.n}</p><p class="wask">${V.bad.length ? `Look again at ${V.bad.map(x => `<b>${esc(wMain(x.w))}</b>`).join(', ')}.` : 'You remembered every word.'}</p></div>`;
      const x = V.q[0], w = x.w, gapH = () => '<span class="wgap" role="img" aria-label="missing word"></span>', own = noteOf('sn.' + x.id), mine = own && wCut(w, own, gapH), q = mine || (w.ex[1] && V.n % 2 && wCut(w, w.ex[1], gapH)) || (w.ex[0] && wCut(w, w.ex[0], gapH));
      return `<div class="wdots" aria-hidden="true">${V.all.map((_, i) => `<i class="${i < V.n ? 'on' : ''}"></i>`).join('')}</div><div class="wcard">${V.open ? `<div class="wbr"><p class="wbig">${esc(wMain(w))}</p>${hear(w)}</div><p class="wask">${esc(EN.cap(String(w.m)))}</p>${w.ex[0] ? `<p class="kick">${wBold(w, own || w.ex[0])}</p>` : ''}`
        : `${mine ? '<p class="kick">You wrote this</p>' : ''}<p class="wask">${q || esc(EN.cap(String(w.m)))}</p>${q ? `<p class="kick">${esc(EN.cap(String(w.m)))}</p>` : ''}`}</div>`;
    };
    const revBar = () => { const V = VW.rev; return !V ? (vOld().length ? '<button type="button" class="btn" data-a="rev">Start</button>' : '<a class="btn" href="#words/mine">Open My words</a>') : V.done ? '<button type="button" class="btn" data-a="rev">Revise 5 more</button>' : V.open ? '<button type="button" class="btn ghost" data-a="ans" data-r="0">I forgot</button><button type="button" class="btn" data-a="ans" data-r="1">I remembered</button>' : '<button type="button" class="btn" data-a="show">Show the word</button>'; };

    /* ---- Progress ---- */
    const viewProg = () => {
      const c = tally(), all = vFlat(), hist = ANS.hist.filter(e => String(e.id).startsWith('w.')), sent = Object.keys(NOTES).filter(u => u.startsWith('sn.') && noteOf(u)).length;
      const hard = all.filter(x => (wst(x.id) || {}).x && vState(x.id) !== 'know').sort((p, q) => wst(q.id).x - wst(p.id).x).slice(0, FIVE);
      const tr = (name, k, l, n, href) => `<${href ? `a href="${href}"` : 'div'} class="wtr"><span>${esc(name)}</span><span class="kick">${n0(k)} of ${n0(n)}</span>${track(k, l, n)}</${href ? 'a' : 'div'}>`;
      return `<div class="whero"><p class="wbig">${n0(c.k + c.l)}</p><p>${c.k + c.l === 1 ? 'word' : 'words'} started, of ${n0(c.all)}</p>${track(c.k, c.l, c.all)}<p class="wkey"><span><i></i>Learnt</span><span><i class="l"></i>Learning</span></p></div>
        <div class="w3"><p><b>${n0(c.k)}</b>learnt</p><p>${hist.length ? `<b>${Math.round(hist.filter(e => e.ok).length / hist.length * 100)}%</b>remembered` : '<b>0</b>revised'}</p><p><b>${n0(sent)}</b>${sent === 1 ? 'sentence' : 'sentences'}</p></div>
        ${hard.length ? `<h2>You forget these most</h2><div class="wtab">${hard.map(x => `<div class="wrow"><a class="wo" href="#words/w/${x.id}"><span class="vd learn"></span><b>${esc(wMain(x.w))}</b><span class="wm">${esc(x.w.m)}</span></a>${hear(x.w)}</div>`).join('')}</div><button type="button" class="wa" data-a="hard">${hard.length === 1 ? 'Revise it' : `Revise these ${hard.length}`}</button>` : ''}
        <h2>By topic</h2><div class="wgrid">${VOC().map(l => l.topics.map((t, k) => { const xs = vAll(l).filter(x => x.topic === k), n = s => xs.filter(x => vState(x.id) === s).length; return tr(t, n('know'), n('learn'), xs.length); }).join('')).join('')}</div>
        <h2>The rest of English</h2><div class="wgrid">${CATS().filter(x => x.id !== 'words').map(x => tr(x.name, x.done, 0, x.of, x.href)).join('')}</div>`;
    };

    const VIEWS = { '': viewAll, mine: viewMine, revise: viewRev, progress: viewProg };
    const barHtml = () => (page === '' ? (VW.form ? '' : giveBar(vMine().length)) : page === 'mine' ? giveBar(vMine().length) : page === 'revise' ? revBar() : '');
    const draw = () => { $('wbody').innerHTML = VIEWS[page](); $('wact').innerHTML = barHtml(); $('wact').hidden = !$('wact').innerHTML; if (page === '') rows(); };
    const soft = () => { const y = scrollY; draw(); scrollTo(0, y); };
    // After a change to one word: only the list and the figures, so the filters and the keyboard stay as they are.
    const list = id => { if (page) { soft(); return; } rows(); $('wsum').innerHTML = sum(); if (id) { const e = view.querySelector(`.wo[data-w="${id}"]`); if (e) e.focus({ preventScroll: true }); } };
    const byId = id => vFlat().find(x => x.id === id) || vFlat(true).find(x => x.id === id);
    const top5 = () => 1 + Math.max(0, ...Object.keys(P).filter(u => u.startsWith('w.')).map(u => (P[u] && P[u].g) || 0));
    const learnIt = (id, g) => { const x = R.start(wst(id) || {}, today()); delete x.kn; if (!x.g) x.g = g || top5(); P['w.' + id] = x; };
    const knowIt = id => { const st = wst(id) || {}; P['w.' + id] = Object.assign(st, { s: true, d: st.d || today(), r: true, v: st.v || 0, n: null, kn: 1 }); };
    const putBack = id => { const r = P['rm.' + id]; delete P['rm.' + id]; if (r && r.w && r.w.s) P['w.' + id] = r.w; saveP(); };
    const startRev = xs => { VW.rev = xs.length ? { q: xs.slice(), all: xs, n: 0, ok: 0, bad: [], open: false } : null; };
    const show = id => { Object.assign(VW, { lv: 0, tp: '', st: '', q: byId(id).w.w, n: 60, open: id }); draw(); };

    if (!VOC().length) {
      paint(`<nav class="wtabs"><a class="wback" href="#library" aria-label="Library">${UI.chev}</a><b>Words</b></nav><p class="msg">${EN.vocab.error ? `The words could not be loaded. ${esc(EN.vocab.error)}` : 'Loading the words...'}</p>${EN.vocab.error ? '<button type="button" class="btn" data-a="retry">Try again</button>' : ''}`, { retry: () => { EN.vocab.error = ''; route(); loadWords(); } });
      return;
    }
    paint(`<nav class="wtabs" aria-label="Words"><a class="wback" href="#library" aria-label="Back to Library" title="Library">${UI.chev}</a>${Object.entries(PAGES).map(([k, t]) => `<a href="#words${k ? '/' + k : ''}"${k === page ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      <div id="saved" class="${page === 'progress' ? '' : 'hush'}">${savedHtml()}</div><div id="wbody" data-c="words"></div><div id="wact"></div><div id="vsay" role="status" hidden></div>`, {
      hear: t => { const x = t.dataset.t, slow = VW.slow === x; VW.slow = slow ? '' : x; A.speak(x, { slow }); },
      copy: async t => { const x = byId(t.dataset.w), w = x.w, own = noteOf('sn.' + x.id), text = `${w.say ? `${w.w} -> ${w.say}` : w.w}: ${w.m}${w.ex[0] ? `\n${w.ex[0]}` : ''}${own ? `\nMine: ${own}` : ''}`; try { await navigator.clipboard.writeText(text); say('Copied'); } catch (e) { say('This browser did not allow the copy'); } },
      pen: t => { const id = t.dataset.w; VW.pen = VW.pen === id ? '' : id; if (page) soft(); else rows(); const e = $('wown'); if (e) e.focus({ preventScroll: true }); },
      undo: () => { const o = VW.undo; if (!o) return; Object.entries(o).forEach(([u, v]) => { if (v === null) delete P[u]; else P[u] = JSON.parse(v); }); saveP(); VW.undo = null; $('vsay').hidden = true; list(); },
      give: () => {
        const xs = vPick(FIVE); if (!xs.length) { say('No new words are left here. Choose another topic.'); return; }
        const at = vMine().length; let g = top5(); xs.forEach(x => learnIt(x.id, g++)); saveP(); logIt({ slug: 'words', k: 'words' });
        VW.jump = at + 1; if (page !== 'mine') { location.hash = '#words/mine'; } else { VW.pen = ''; draw(); jump(); }
      },
      before: () => { const h = document.documentElement.scrollHeight; VW.top = Math.max(0, VW.top - 20); draw(); scrollTo(0, scrollY + document.documentElement.scrollHeight - h); },
      know: t => {                                                                       // in My words: known, and a new word takes its place
        const id = t.dataset.w, st = wst(id), x = vPick(1, id)[0], old = units('w.' + id, ...(x ? ['w.' + x.id] : [])), g = st.g || top5();
        knowIt(id); delete P['w.' + id].g; if (x) learnIt(x.id, g); saveP(); soft(); say(x ? `You know "${wMain(byId(id).w)}". Here is a new word.` : 'Marked as known', old);
      },
      open: t => { const id = t.dataset.w; VW.open = VW.open === id ? '' : id; VW.pen = ''; rows(); const e = view.querySelector(`.wo[data-w="${id}"]`); if (e) e.focus({ preventScroll: true }); },
      more: () => { VW.n += 60; rows(); },
      learn: t => { const id = t.dataset.w, old = units('w.' + id); learnIt(id); saveP(); list(id); say('Added to My words', old); },
      again: t => { const id = t.dataset.w, old = units('w.' + id); learnIt(id); saveP(); list(id); say('It comes back in Revise', old); },
      knew: t => { const id = t.dataset.w, old = units('w.' + id); knowIt(id); saveP(); list(id); say('Marked as learnt', old); },
      gone: t => { const id = t.dataset.w, x = byId(id), old = units('w.' + id, 'rm.' + id); P['rm.' + id] = { at: Date.now(), w: wst(id) }; delete P['w.' + id]; VW.open = ''; saveP(); list(); say(`Removed "${x.w.w}"`, old); },
      back: t => { putBack(t.dataset.w); VW.open = ''; list(); say('It is back in the list'); },
      rev: () => { startRev(vOld().slice(0, FIVE)); draw(); scrollTo(0, 0); },
      hard: () => { startRev(vFlat().filter(x => (wst(x.id) || {}).x && vState(x.id) !== 'know').sort((p, q) => wst(q.id).x - wst(p.id).x).slice(0, FIVE)); VW.keep = true; location.hash = '#words/revise'; },
      show: () => { VW.rev.open = true; draw(); },
      ans: t => {
        const V = VW.rev, x = V.q.shift(), ok = t.dataset.r === '1', st = wst(x.id); V.open = false;
        if (!V.bad.includes(x)) {                                                        // asked again in the same five: not counted twice
          V.n++; if (ok) V.ok++; else { V.bad.push(x); V.q.push(x); }
          if (st) { if (!ok || st.l !== today()) EN.wordResult(P, x.id, ok, today()); if (!ok) st.x = (st.x || 0) + 1; saveP(); }   // one step up a day at most
          answered({ id: `w.${x.id}.r1`, t: 'recall' }, ok, 'word');
        } else if (!ok && V.q.length) V.q.push(x);
        if (!V.q.length) { V.done = true; logIt({ slug: 'words', k: 'words' }); }
        draw(); scrollTo(0, 0);
      },
      add: () => { VW.form = { id: '' }; draw(); ($('aw').value ? $('am') : $('aw')).focus(); },
      edit: t => { VW.form = { id: t.dataset.w }; draw(); scrollTo(0, 0); $('am').focus({ preventScroll: true }); },
      cancel: () => { VW.form = null; draw(); },
      save: () => {
        const err = (t, el) => { $('aerr').hidden = false; $('aerr').textContent = t; $(el).focus(); };
        const clean = i => $(i).value.replace(/\s+/g, ' ').trim(), f = VW.form, old = f.id ? myWord(f.id) : null, w = old ? old.w : clean('aw'), m = clean('am'), id = old ? f.id : EN.bankSlug(w).slice(0, 80);
        if (!w) { err('Write the word.', 'aw'); return; }
        if (!id) { err('Use English letters.', 'aw'); return; }
        if (!old && byId(id)) { if (isGone(id)) putBack(id); VW.form = null; show(id); say(`"${w}" is already in the list`); return; }
        if (!m) { err('Write what it means.', 'am'); return; }
        const [l, k] = $('at').value.split('|');
        P['my.' + id] = { w, m, x: clean('ax'), l, t: Number(k), at: old ? old.at : Date.now() };
        if (!old && !wst(id)) learnIt(id);                                               // a word of your own is one you want to learn
        saveP(); EN.addMine(id, myWord(id)); VW.form = null; show(id); say(old ? 'Saved' : 'Added. It is also in My words.');
      },
    });
    const jump = () => { const n = VW.jump; VW.jump = 0; const e = n && $('wn' + n), nav = view.querySelector('.wtabs'); if (e) scrollTo(0, Math.max(0, e.getBoundingClientRect().top + scrollY - nav.offsetHeight - (matchMedia('(min-width:960px)').matches ? 62 : 0) - 3)); };
    VW.redraw = rows;
    VW.said = t => { const [c, m] = fb(byId(t.dataset.w), t.value); $('wg').className = `wg ${c}`; $('wg').innerHTML = m; };
    draw(); if (VW.jump) setTimeout(jump, 0);
  }
  // Typing and choosing on the Words page: one listener for the whole page, because the lists are redrawn.
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'vq') { VW.q = t.value; VW.n = 60; VW.open = ''; const p = t.selectionStart; VW.redraw(); try { t.setSelectionRange(p, p); } catch (x) { /* not a text field */ } }
    else if (t.id === 'wown') { setNote('sn.' + t.dataset.w, t.value); VW.said(t); }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'wfrom') VW.from = t.value;
    else if (t.id === 'vtp' || t.id === 'vst' || t.id === 'vlv') { VW[t.id.slice(1)] = t.id === 'vlv' ? Number(t.value) : t.value; VW.n = 60; VW.open = ''; VW.redraw(); }
  });

  function myResults() {
    const c = EN.counts(P, today()), reads = LOG.hist.filter(e => e.k === 'read');
    const lines = [`Interview Hunt English results, ${today()}`, `Lessons done: ${c.days} of ${EN.TOTAL_DAYS}. Words started: ${c.words}. Mistake bank: ${c.bank} open, ${c.cleared} cleared.`, '', 'Reading aloud (date, unit, understood %, words a minute, pauses, missed words):'];
    reads.slice(-40).forEach(e => lines.push(`- ${e.d} ${e.slug}: ${e.u === null || e.u === undefined ? '-' : e.u + '%'}, ${e.wpm || '-'} wpm, pauses ${e.kept !== null && e.kept !== undefined ? e.kept + ' kept' : e.p}, missed: ${(e.m || []).join(' ') || '-'}`));
    lines.push('', 'Mistake bank (times missed, item, right answer):');
    Object.entries(P).filter(([u, st]) => u.startsWith('x.') && st && st.s).sort((a, b) => (b[1].m || 0) - (a[1].m || 0)).slice(0, 60).forEach(([u, st]) => { const it = getItem(u.slice(2)); lines.push(`- ${st.m || 1}x ${u.slice(2)}${st.r ? ' (cleared)' : ''}: ${it ? EN.answerText(it) : '?'}`); });
    const flags = Object.keys(NOTES).filter(u => u.startsWith('f.'));
    if (flags.length) { lines.push('', 'Flagged as "my answer is right":'); flags.forEach(u => lines.push(`- ${u.slice(2)}: ${noteOf(u)}`)); }
    const lns = Object.keys(NOTES).filter(u => u.startsWith('l.'));
    if (lns.length) { lines.push('', 'My lines:'); lns.forEach(u => lines.push(`- ${u.slice(2)}: ${noteOf(u)}`)); }
    const texts = Object.keys(NOTES).filter(u => u.startsWith('t.')).sort();
    if (texts.length) { lines.push('', 'My writing (please correct it):'); texts.forEach(u => lines.push(`- ${u.slice(2)}: ${noteOf(u)}`)); }
    const g = diagOf();
    if (g) lines.push('', `First check (${g.d}): patterns ${g.e.join('/')}, words ${g.w.join('/')}, sounds ${g.s.join('/')}, stress ${g.t.join('/')}. Missed: ${(g.miss || []).join(' ') || '-'}`);
    const gr = TOPICS().map(t => [t, gStat(t)]).filter(x => x[1].seen), gap = gapOf();
    if (gr.length) { lines.push('', 'Grammar course (topic: right of its questions, state, answers by stage as right/seen):'); gr.forEach(([t, x]) => lines.push(`- ${t.id}: ${x.right}/${x.n} ${x.st}${t.v === 2 ? `, understand ${x.stages[0].right}/${x.stages[0].seen}, form ${x.stages[1].right}/${x.stages[1].seen}, use ${x.stages[2].right}/${x.stages[2].seen}` : ''}`)); }
    if (gap) lines.push('', `Grammar gap check (${gap.d}): to study: ${Object.keys(gap.k).filter(k => gap.k[k] === 0).join(' ') || '-'}. Looks known: ${Object.keys(gap.k).filter(k => gap.k[k] === 1).join(' ') || '-'}`);
    const gtexts = Object.keys(NOTES).filter(u => u.startsWith('ht.')).sort();
    if (gtexts.length) { lines.push('', 'Grammar tasks I wrote (please correct them):'); gtexts.forEach(u => lines.push(`- ${u.slice(3)}: ${noteOf(u)}`)); }
    PLAN.TALKS.filter(t => talkDone(t.id)).forEach(t => lines.push('', `Talk report ${t.id}:`, noteOf('r.' + t.id)));
    lines.push(...confResults());
    return lines.join('\n');
  }
  function viewProgress() {
    const reads = LOG.hist.filter(e => e.k === 'read' && e.wpm);
    const firstOf = {}; reads.forEach(e => { if (e.slug !== 'own' && e.u !== null && e.u !== undefined && !firstOf[e.slug]) firstOf[e.slug] = e; });
    const bars = Object.values(firstOf).slice(-12), lastRead = reads[reads.length - 1];
    const talks = PLAN.TALKS.filter(t => talkDone(t.id)).map(t => ({ t, r: reportOf(t.id) }));
    paint(`<div><p class="kick">Measured from your own answers and recordings</p><h1>Progress</h1></div>
      ${progressHead()}
      ${confProgress()}
      ${bars.length ? `<section class="card"><h2>Reading aloud</h2><p class="small kick" style="margin:0">The share of words a machine understood, first take of each paragraph, oldest on the left.</p><div class="bars" role="img" aria-label="Understood: ${bars.map(e => e.u + ' per cent').join(', ')}">${bars.map(e => `<div style="height:${Math.max(18, Math.round((e.u - 40) * 1.7))}px">${e.u}</div>`).join('')}</div>${lastRead && lastRead.wpm > 60 && lastRead.wpm < 240 ? `<p class="small kick">Latest pace: ${lastRead.wpm} words a minute. Aim for 120 to 150.</p>` : ''}</section>` : ''}
      ${talks.length ? `<section class="card"><h2>Talks</h2><div class="lst">${talks.map(({ t, r }) => `<a href="#talk/${t.id}"><div class="grow"><b>${esc(talkName(t))}</b><div class="small kick">${r.minutes ? r.minutes + ' min · ' : ''}${plural(r.mistakes.length, 'mistake')}${r.scores.clear ? ` · easy to understand ${r.scores.clear}/5` : ''}</div></div><span class="chev">${UI.chev}</span></a>`).join('')}</div></section>` : ''}
      ${!LESSONS ? '' : `<div class="stepz">${stepRow('lesson', UI.check, 'The first check', diagOf() ? `Taken on ${fmtDay(diagOf().d)}: see where you started` : 'Not taken yet: 12 minutes, once', '#first')}</div>`}
      <details class="more"><summary>Copy my results</summary><div><p class="small kick">At the end of each stage, copy this and paste it into the chat where the course is written. The next lessons are shaped by it.</p><button type="button" class="btn ghost" data-a="copy">Copy my results</button><textarea class="prompt" readonly aria-label="Your results">${esc(myResults())}</textarea></div></details>`, {
      copy: t => copy(myResults(), t, 'Copied'),
    });
  }

  function viewTalk(id) {
    const talk = PLAN.TALKS.find(t => t.id === id), week = PLAN.weekOf(EN.currentDay(P) || EN.TOTAL_DAYS);
    if (!talk) {
      const open = PLAN.TALKS.filter(t => t.week <= week), n = open.filter(t => talkDone(t.id)).length;
      paint(`<div data-c="talk"><p class="kick">${n} of ${open.length} done</p><h1>Talk partner</h1></div>
        ${why1('Ten minutes of real talk with ChatGPT or Claude, using a prompt from here. It writes a report; you paste it back, and your mistakes join your reviews. One comes at the end of each unit.', 'talk')}
        <section class="card" style="gap:0"><div class="lst">${open.map(t => `<a href="#talk/${t.id}"><div class="grow"><b>${esc(talkName(t))}</b><div class="small kick">${esc(t.id === 'base' ? 'Find your real mistakes' : PLAN.WEEKS[t.week - 1].situation)}</div></div>${talkDone(t.id) ? `<span class="okt">${UI.check}</span>` : `<span class="chev">${UI.chev}</span>`}</a>`).join('')}</div></section>`, {});
      return;
    }
    const prompt = EN.partnerPrompt(talk);
    let rep = reportOf(talk.id), msg = '', pasting = !rep;
    const shown = () => {
      if (pasting) return `<textarea class="inp wide" id="rep" rows="5" placeholder="Paste the report from ChatGPT or Claude" ${NOFIX}></textarea><button type="button" class="btn ghost" data-a="read">Read the report</button>${msg ? `<p class="msg bad">${esc(msg)}</p>` : ''}`;
      const s = rep.scores;
      return `<p class="msg good"><b>${rep.minutes ? `${rep.minutes} minutes · ` : ''}${plural(rep.mistakes.length, 'mistake')}${rep.mistakes.length ? ' added to your reviews' : ''}</b></p>
        ${Object.keys(s).length ? `<p class="small">Easy to understand ${s.clear || '-'}/5 · Grammar ${s.grammar || '-'}/5 · Words ${s.words || '-'}/5 · Flow ${s.flow || '-'}/5</p>` : ''}
        ${rep.mistakes.map(m => `<div class="mk"><span class="strike">${esc(m.said)}</span><b>${esc(m.better)}</b><span class="small kick">${esc(m.type)} · comes back in your reviews</span></div>`).join('')}
        ${rep.unclear.length ? `<div><span class="kick">Words it could not catch</span><div class="withs">${rep.unclear.map(u => `<span>${esc(u.w)}${u.heard ? ` (heard "${esc(u.heard)}")` : ''}</span>`).join('')}</div></div>` : ''}
        ${rep.good ? `<p class="small"><b>Good:</b> ${esc(rep.good)}</p>` : ''}${rep.next ? `<p class="small"><b>Practise next:</b> ${esc(rep.next)}</p>` : ''}
        <a class="btn" href="#library">Back to Library</a><button type="button" class="link" data-a="again">Paste another report for this talk</button>`;
    };
    paint(`<div data-c="talk"><p class="kick">${esc(talk.id === 'base' ? LESSONS ? 'Before or beside lesson 1' : 'Start here' : `Unit ${talk.week} talk`)} · 10 minutes</p><h1>${esc(talk.id === 'base' ? 'The first talk' : `Talk: ${PLAN.WEEKS[talk.week - 1].situation.replace(/^Stage review: /, '')}`)}</h1></div>
      <section class="card"><b>1. Copy the prompt</b><textarea class="prompt" readonly aria-label="The prompt">${esc(prompt)}</textarea><button type="button" class="btn" data-a="copy">Copy the prompt</button></section>
      <section class="card"><b>2. Talk</b><ol class="points"><li>Open ChatGPT or Claude on your phone and start a new chat.</li><li>Paste the prompt and send it.</li><li>Switch to voice (the microphone or headphones button) and talk. Earphones help.</li><li>After about 10 minutes say "report". If it reads the report aloud, end the voice chat: the text is in the chat.</li></ol></section>
      <section class="card" id="back"><b>3. Paste the report here</b>${shown()}</section>
      <p class="small kick">Reports are saved with your progress. At the end of each stage they shape the next lessons (Progress, "Copy my results").</p>`, {
      copy: t => copy(prompt, t, 'Copied. Now open ChatGPT or Claude'),
      again: () => { pasting = true; msg = ''; $('back').innerHTML = `<b>3. Paste the report here</b>${shown()}`; },
      read: () => {
        const raw = $('rep').value.trim().slice(0, 19000), r = EN.parseReport(raw);
        if (!r.ok) { msg = raw ? 'This does not look like the report. Ask the assistant: "Write the report again in the EAGLEHUNT REPORT format", then paste all of it.' : 'Paste the report first.'; $('back').innerHTML = `<b>3. Paste the report here</b>${shown()}`; return; }
        for (const u of Object.keys(P)) if (u.startsWith(`x.r.${talk.id}.`)) delete P[u];       // an older report for this talk
        setNote('r.' + talk.id, raw);
        rep = reportOf(talk.id);
        rep.mistakes.forEach((m, i) => EN.bankAdd(P, EN.reportItem(talk.id, i, m).id, today()));
        saveP();
        logIt(Object.assign({ slug: 'r.' + talk.id, k: 'talk', mins: rep.minutes || 0, n: rep.mistakes.length }, rep.scores));
        pasting = false; $('back').innerHTML = `<b>3. Paste the report here</b>${shown()}`;
      },
    });
  }

  /* ---------- games (#play): short timed rounds on what the course teaches. Best scores are the units g.<game>, k: [best, plays]. ---------- */
  const GAMES = [
    { id: 'sprint', name: 'Word sprint', about: '60 seconds. A word appears: tap its meaning. A streak of right answers scores double.', why: 'Trains instant recall, which is what speaking needs.' },
    { id: 'pairs', name: 'Pairs', about: 'Six words, six meanings. Match them all, three boards, as fast as you can.', why: 'Trains telling near words apart.' },
    { id: 'rush', name: 'Sentence rush', about: '90 seconds. Tap the words in order to build each sentence.', why: 'Trains word order until it is automatic.' },
    { id: 'forms', name: 'Verb forms', about: '60 seconds. A verb appears: tap its past and third form.', why: 'Trains went and gone, did and done, until you never stop to think.' },
  ];
  const bankPool = () => Object.values(EN.WORDS).filter(w => w.bank && w.list !== 'global' && w.m);
  const gBest = id => { const st = P['g.' + id]; return st && st.k ? st.k[0] : 0; };
  function gEnd(id, score, extra) {
    const old = P['g.' + id], best = Math.max(score, old && old.k ? old.k[0] : 0), plays = (old && old.k ? old.k[1] : 0) + 1, isBest = score > 0 && (!old || !old.k || score > old.k[0]);
    P['g.' + id] = { s: true, d: (old && old.d) || today(), r: true, v: 0, n: null, t: 1, k: [best, plays] }; saveP();
    logIt({ slug: 'g.' + id, k: 'game', mins: 1, right: score, total: score });
    $('game').innerHTML = `<section class="card gend"><p class="kick" style="margin:0">${isBest ? 'New best' : `Your best: ${best}`}</p><div class="gscore ${isBest ? 'pop' : ''}">${score}</div>${extra || ''}<button type="button" class="btn" data-a="again">Play again</button><a class="btn ghost" href="#play">All games</a></section>`;
  }
  const gHud = (secs, label) => `<div class="ghud"><div class="gbar"><i style="animation-duration:${secs}s"></i></div><div class="between"><span class="small kick">${label}</span><b id="gsc">0</b></div></div>`;
  const bump = () => { const n = $('gsc'); if (n) { n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); } };
  function playSprint(me) {
    const all = bankPool(), mine = all.filter(w => wst(w.id)), pool = mix((mine.length >= 12 ? mine : all).slice()).slice(0, 80);
    let i = 0, score = 0, streak = 0; const missed = [];
    $('game').innerHTML = `${gHud(60, mine.length >= 12 ? 'From the words you have started' : 'From the whole word bank')}<div id="gq"></div>`;
    const ask = () => {
      const w = pool[i % pool.length], others = mix(all.filter(x => x.set === w.set && x.id !== w.id)).slice(0, 2), opts = mix([w].concat(others));
      $('gq').innerHTML = `<div class="gword slide">${esc(w.w)}</div><div class="gopts">${opts.map(o => `<button type="button" class="opt" data-a="gpick" data-id="${esc(o.id)}">${esc(o.m)}</button>`).join('')}</div>${streak >= 3 ? `<p class="small kick" style="text-align:center;margin:0">Streak of ${streak}: double points</p>` : ''}`;
      ACT.gpick = t => {
        const ok = t.dataset.id === w.id; t.classList.add(ok ? 'right' : 'wrong'); ACT.gpick = () => {};
        if (ok) { streak++; score += streak > 3 ? 2 : 1; $('gsc').textContent = score; bump(); } else { streak = 0; missed.push(w); view.querySelector(`[data-id="${CSS.escape(w.id)}"]`).classList.add('right'); }
        setTimeout(() => { if (me === alive && $('gq')) { i++; ask(); } }, ok ? 220 : 900);
      };
    };
    ask();
    setTimeout(() => { if (me !== alive) return; gEnd('sprint', score, missed.length ? `<div class="gmiss"><b>Look at these again</b>${missed.slice(0, 8).map(w => `<span><b>${esc(w.w)}</b>: ${esc(w.m)}</span>`).join('')}</div>` : '<p class="msg good">No mistakes.</p>'); }, 60000);
  }
  function playPairs(me) {
    const all = bankPool(), sets = EN.BANK.filter(x => x.list !== 'global' && x.words.filter(w => w.bank).length >= 6);
    let board = 0; const t0 = Date.now(); let slips = 0;
    const next = () => {
      const set = sets[Math.floor(Math.random() * sets.length)], ws = mix(set.words.filter(w => w.bank)).slice(0, 6);
      const cards = mix(ws.map(w => ({ id: w.id, k: 'w', t: w.w })).concat(ws.map(w => ({ id: w.id, k: 'm', t: w.m }))));
      let open = null, left = 6;
      $('game').innerHTML = `<div class="between"><span class="small kick">Board ${board + 1} of 3 · ${esc(set.name)}</span><b id="gsc">${slips} slips</b></div><div class="gpairs">${cards.map((c, i) => `<button type="button" class="gcard ${c.k}" data-a="gcard" data-i="${i}">${esc(c.t)}</button>`).join('')}</div>`;
      ACT.gcard = t => {
        const c = cards[Number(t.dataset.i)]; if (t.classList.contains('gone') || t === (open && open.t)) return;
        if (!open) { open = { c, t }; t.classList.add('sel'); return; }
        const a = open; open = null;
        if (a.c.id === c.id && a.c.k !== c.k) { [a.t, t].forEach(n => { n.classList.remove('sel'); n.classList.add('gone'); }); left--; if (!left) { board++; setTimeout(() => { if (me !== alive) return; if (board < 3) next(); else { const secs = Math.round((Date.now() - t0) / 1000), score = Math.max(1, 300 - secs - slips * 5); gEnd('pairs', score, `<p class="small kick" style="margin:0">${secs} seconds, ${slips} slips. Faster and cleaner scores higher.</p>`); } }, 450); } }
        else { slips++; $('gsc').textContent = `${slips} slips`; [a.t, t].forEach(n => { n.classList.remove('sel'); n.classList.add('shake'); setTimeout(() => n.classList.remove('shake'), 400); }); }
      };
    };
    if (!sets.length || !all.length) { $('game').innerHTML = '<p class="msg">The word bank is not loaded.</p>'; return; }
    next();
  }
  function playRush(me) {
    const pool = mix(Object.values(EN.INDEX).filter(it => it.t === 'order' && it.tiles && it.tiles.length <= 9 && (it.src === 'grammar' || it.src === 'word' || it.src === 'drill')));
    let i = 0, score = 0;
    $('game').innerHTML = `${gHud(90, 'Tap the words in order')}<div id="gq"></div>`;
    const ask = () => {
      const it = pool[i % pool.length], want = EN.norm(it.answers[0]).split(' '); let got = [];
      const tiles = mix(it.tiles.map((t, k) => ({ t, k })));
      const draw = () => { $('gq').innerHTML = `<div class="gline slide">${got.map(g => `<span>${esc(g.t)}</span>`).join('') || '<span class="kick">...</span>'}</div><div class="pool">${tiles.map(x => `<button type="button" class="tile" data-a="gtile" data-k="${x.k}" ${got.includes(x) ? 'disabled style="opacity:.25"' : ''}>${esc(x.t)}</button>`).join('')}</div><button type="button" class="btn ghost" data-a="gskip">Skip</button>`; };
      ACT.gskip = () => { i++; ask(); };
      ACT.gtile = t => {
        const x = tiles.find(y => y.k === Number(t.dataset.k)); if (got.includes(x)) return;
        const soFar = EN.norm(got.concat([x]).map(g => g.t).join(' '));
        const fits = it.answers.some(a => EN.norm(a).startsWith(soFar) && (EN.norm(a).length === soFar.length || EN.norm(a)[soFar.length] === ' '));
        if (!fits) { t.classList.add('shake'); setTimeout(() => t.classList.remove('shake'), 400); return; }
        got.push(x); draw();
        if (got.length === tiles.length) { score++; $('gsc').textContent = score; bump(); view.querySelector('.gline').classList.add('right'); setTimeout(() => { if (me === alive && $('gq')) { i++; ask(); } }, 500); }
      };
      draw();
    };
    if (!pool.length) { $('game').innerHTML = '<p class="msg">No sentences are loaded.</p>'; return; }
    ask();
    setTimeout(() => { if (me === alive) gEnd('rush', score, '<p class="small kick" style="margin:0">Sentences built in 90 seconds.</p>'); }, 90000);
  }
  function playForms(me) {
    const l = (EN.LISTS || []).find(x => x.id === 'irregular-verbs');
    if (!l) { $('game').innerHTML = '<p class="msg">The verb list is not loaded yet.</p>'; return; }
    const one = c => c.split(' / ')[0].replace(/\(.*?\)/g, '').trim(), rows = mix(EN.listRows(l).slice());
    let i = 0, score = 0; const missed = [];
    $('game').innerHTML = `${gHud(60, 'Past and third form')}<div id="gq"></div>`;
    const ask = () => {
      const r = rows[i % rows.length], base = one(r[0]), right = `${one(r[1])} · ${one(r[2])}`;
      const ed = base + (base.endsWith('e') ? 'd' : 'ed'), wrongs = [`${one(r[1])} · ${one(r[1])}`, `${one(r[2])} · ${one(r[2])}`, `${ed} · ${ed}`, `${one(r[2])} · ${one(r[1])}`, `${one(r[1])} · ${ed}`].filter((x, k, a) => x !== right && a.indexOf(x) === k);
      const opts = mix([right].concat(mix(wrongs).slice(0, 2)));
      $('gq').innerHTML = `<div class="gword slide">${esc(base)}</div><div class="gopts">${opts.map(o => `<button type="button" class="opt" style="text-align:center" data-a="gpick" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
      ACT.gpick = t => {
        const ok = t.dataset.o === right; t.classList.add(ok ? 'right' : 'wrong'); ACT.gpick = () => {};
        if (ok) { score++; $('gsc').textContent = score; bump(); } else { missed.push(r); [...view.querySelectorAll('[data-o]')].find(n => n.dataset.o === right).classList.add('right'); }
        setTimeout(() => { if (me === alive && $('gq')) { i++; ask(); } }, ok ? 200 : 1000);
      };
    };
    ask();
    setTimeout(() => { if (me === alive) gEnd('forms', score, missed.length ? `<div class="gmiss"><b>Say these aloud</b>${missed.slice(0, 8).map(r => `<span>${esc(r[0])} · ${esc(r[1])} · ${esc(r[2])}</span>`).join('')}</div>` : '<p class="msg good">No mistakes.</p>'); }, 60000);
  }
  function viewPlay(id) {
    const g = GAMES.find(x => x.id === id);
    if (!g) {
      paint(`<div data-c="play"><p class="kick">Three minutes, when you do not feel like studying</p><h1>Games</h1></div>
        <div class="stepz">${GAMES.map(x => `<a class="step" data-c="play" href="#play/${x.id}"><span class="ic">${UI.play}</span><span class="grow"><b>${esc(x.name)}</b><span>${esc(x.why)}</span></span>${gBest(x.id) ? `<span class="mn">best ${gBest(x.id)}</span>` : ''}<span class="chev">${UI.chev}</span></a>`).join('')}</div>`, {});
      return;
    }
    const start = () => { paint(`<div><p class="kick">${esc(g.about)}</p><h1>${esc(g.name)}</h1></div><div id="game"></div>`, { again: start }, 'game'); ({ sprint: playSprint, pairs: playPairs, rush: playRush, forms: playForms })[g.id](alive); };
    paint(`<div data-c="play"><p class="kick">Game</p><h1>${esc(g.name)}</h1></div><section class="card"><p style="margin:0">${esc(g.about)}</p>${gBest(g.id) ? `<p class="small kick" style="margin:0">Your best: ${gBest(g.id)}</p>` : ''}<button type="button" class="btn" data-a="start">Start</button></section>`, { start });
  }

  // Settings: the voice, the word check, my own facts, dark mode. Nothing to study here.
  function viewSettings() {
    const s = A.settings(), voices = A.voices(), isDark = () => (document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
    const SLOTS = [['name', 'Name'], ['job', 'Job'], ['company', 'Company'], ['city', 'City']];
    paint(`<div><h1>Settings</h1></div>
      <section class="card"><h2>Course</h2>
        <label class="ck"><input type="checkbox" id="simple"${s.simple ? ' checked' : ''}><span>Show only the ${CORE.length} basic topics</span></label>
        <p class="small kick">Off: everything is shown. On: only the ${CORE.length} grammar topics that daily speaking needs most. Your progress is kept either way.</p></section>
      <section class="card"><h2>Voice</h2>
        <label class="rowx"><span class="grow">Accent</span><select class="inp" id="accent"><option value="in"${(s.accent || 'in') === 'in' ? ' selected' : ''}>Indian</option><option value="uk"${s.accent === 'uk' ? ' selected' : ''}>British</option><option value="us"${s.accent === 'us' ? ' selected' : ''}>American</option></select></label>
        ${voices.length ? `<label class="rowx"><span class="grow">Exact voice</span><select class="inp" id="voice" style="max-width:60%"><option value="">Best match</option>${voices.map(v => `<option value="${esc(v.voiceURI)}"${s.voice === v.voiceURI ? ' selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>` : '<p class="msg bad">This browser offers no English voice, so listening steps are silent here.</p>'}
        <label class="rowx"><span class="grow">Speed</span><select class="inp" id="rate"><option value="0.85"${s.rate === 0.85 ? ' selected' : ''}>Slower</option><option value="1"${!s.rate || s.rate === 1 ? ' selected' : ''}>Normal</option><option value="1.1"${s.rate === 1.1 ? ' selected' : ''}>Faster</option></select></label>
        <button type="button" class="btn ghost" data-a="test">${ICON.play} Test the voice</button>
        <p class="small kick">Stories, lessons and interviews use an Indian English voice, since most of your work talk is with Indian colleagues. Sound practice uses a British or American voice, because some Indian device voices say v and w the same way.</p></section>
${!s.simple ? `      <section class="card"><h2>Word check</h2>
        <label class="ck"><input type="checkbox" id="check"${s.check === false ? '' : ' checked'}><span>Let a machine tell me which words it understood when I read aloud</span></label>
        <p class="small kick">${A.serverReady() ? 'On. Your recording goes to the Interview Hunt server to be turned into text, and is not kept there. Recordings themselves stay on this device.' : self.EH && EH.sync.connected() ? 'You are offline or the check is switched off.' : 'The word check on a phone needs this browser to be saved online: see the Interview Hunt start page.'}</p></section>
      <section class="card"><h2>My facts</h2><p class="small kick">The speaking steps fill these in, and lesson by lesson they become your interview script.</p>
        <div class="frames">${SLOTS.map(([k, n]) => `<div class="fl"><span style="width:84px">${n}</span><input class="inp" style="flex:1" data-slot="${k}" aria-label="${n}" value="${esc(noteOf('l.' + k))}" autocomplete="off"></div>`).join('')}</div></section>` : ''}
      <section class="card"><h2>Answers</h2>
        <label class="ck"><input type="checkbox" id="sfx"${s.sfx === false ? '' : ' checked'}><span>Play a soft sound on a right or a wrong answer</span></label>
        ${navigator.vibrate ? `<label class="ck"><input type="checkbox" id="haptic"${s.haptic === false ? '' : ' checked'}><span>Vibrate on a wrong answer</span></label>` : ''}
        <label class="ck"><input type="checkbox" id="tilesOn"${(s.tiles === undefined ? phone : s.tiles) ? ' checked' : ''}><span>Tap word tiles instead of typing, where a sentence can be built from tiles</span></label>
        <p class="small kick">Typing is harder and teaches more. Tiles are quicker on a phone. You can also switch on any such question.</p></section>
      <section class="card"><h2>Display</h2><button type="button" class="btn ghost" data-a="theme" id="theme">${isDark() ? 'Light mode' : 'Dark mode'}</button></section>
      <a class="btn ghost" href="../../index.html">All courses, sync and the daily reminder</a>`, {
      test: () => A.speak('We review every Wednesday, and everyone is welcome to give advice.'),
      theme: () => { const n = isDark() ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', n); try { localStorage.setItem('dsa.theme', JSON.stringify(n)); } catch (e) { /* not kept */ } $('theme').textContent = isDark() ? 'Light mode' : 'Dark mode'; },
    });
    $('simple').addEventListener('change', e => { A.saveSettings({ simple: e.target.checked }); route(); toast(e.target.checked ? 'Only the basic topics are shown.' : 'Everything is shown.'); });
    $('accent').addEventListener('change', e => A.saveSettings({ accent: e.target.value, voice: '' }));
    if ($('voice')) $('voice').addEventListener('change', e => A.saveSettings({ voice: e.target.value }));
    $('rate').addEventListener('change', e => A.saveSettings({ rate: Number(e.target.value) }));
    if ($('check')) $('check').addEventListener('change', e => A.saveSettings({ check: e.target.checked }));
    $('sfx').addEventListener('change', e => { A.saveSettings({ sfx: e.target.checked }); if (e.target.checked) A.cue(true); });
    if ($('haptic')) $('haptic').addEventListener('change', e => A.saveSettings({ haptic: e.target.checked }));
    $('tilesOn').addEventListener('change', e => A.saveSettings({ tiles: e.target.checked }));
  }

  /* ---------------- celebration ---------------- */
  function toast(text) { const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = text; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }
  function celebrate() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div'), cols = ['#2F6BE0', '#7C5CE0', '#12946A', '#E2752B', '#D6457A', '#F5B301'];
    box.className = 'cf';
    box.innerHTML = Array.from({ length: 46 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % cols.length]};--dx:${Math.round(Math.random() * 160 - 80)}px;--r:${Math.round(Math.random() * 900 - 450)}deg;animation-duration:${(1.1 + Math.random() * 1.1).toFixed(2)}s;animation-delay:${(Math.random() * 0.25).toFixed(2)}s"></i>`).join('');
    document.body.appendChild(box); setTimeout(() => box.remove(), 2700);
  }
  const UI = {
    lesson: svg('<path d="M3 5h7a3 3 0 0 1 2 1 3 3 0 0 1 2-1h7v14h-7a2 2 0 0 0-2 1 2 2 0 0 0-2-1H3z"/><path d="M12 6v14"/>'), grammar: ICON.grammar, words: ICON.words,
    lists: svg('<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>'),
    sounds: svg('<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'), speaking: svg('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'),
    writing: ICON.write, read: ICON.mic, play: svg('<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 11v4M6 13h4M15.5 12.5h.01M18 14.5h.01"/>'),
    talk: svg('<path d="M3 5h12v8H8l-5 4z"/><path d="M18 9h3v8l-3-2h-6"/>'), search: svg('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>'), check: svg('<path d="M5 12l4.5 4.5L19 7"/>'),
    flame: svg('<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2 0 2 1 3 2 3 0-3-1-5 1-8.8z"/>'), bolt: svg('<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>'),
    library: svg('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
    practice: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'), chev: svg('<path d="M9 6l6 6-6 6"/>'), bulb: svg('<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-.7.7-1 1.4-1 2H9c0-.6-.3-1.3-1-2z"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), star: svg('<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/>'), cards: svg('<rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-2"/>'),
  };
  const bar = (done, of) => `<div class="bar2"><i data-w="${of ? Math.min(100, Math.round(done / of * 100)) : 0}"></i></div>`;
  // After a paint: fill the rings and bars, so that they move.
  function wake() {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      view.querySelectorAll('.bar2 i').forEach(i => { i.style.width = i.dataset.w + '%'; });
    }));
  }
  // A list row that opens a page: an icon, a title, one line under it.
  const stepRow = (c, icon, t, sub, href, tail) => `<a class="step" data-c="${c}" href="${href}"><span class="ic">${icon}</span><span class="grow"><b>${esc(t)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</span>${tail ? `<span class="mn">${esc(tail)}</span>` : ''}<span class="chev">${UI.chev}</span></a>`;
  // A "why" note in one line: its first sentence, and the rest behind a tap.
  const why1 = (text, c) => { const t = String(text || '').trim(), m = /^(.+?[.!?])\s+(.+)$/.exec(t); return m ? `<details class="why1" data-c="${c}"><summary>${esc(m[1])}</summary><p>${esc(m[2])}</p></details>` : `<p class="why1" data-c="${c}">${esc(t)}</p>`; };

  /* ---------------- v2: the books (js/books.js): Sounds, Speaking, Writing ---------------- */
  const BOOKS = () => EN.BOOKS || [];
  // Speaking has one order everywhere (js/acts-list.js): its groups replace the ones in books.js, the units are the same.
  const CAN = {}, OPENG = {};
  { const sp = BOOKS().find(b => b.id === 'speaking'), L = EN.ACT_LIST; if (sp && L) { const all = Object.fromEntries(sp.parts.flatMap(p => p.units).map(u => [u.id, u])); sp.parts = L.map(g => ({ name: g.name, note: g.note, units: g.units.map(([id, can]) => { CAN[id] = can; return all[id]; }) })); } }
  const bUnits = b => b.parts.flatMap(p => p.units);
  const uDone = u => Boolean(P['b.' + u.id]);
  const actOf = id => (EN.ACTS || {})[id] || null;
  // The unit to suggest next: the ones with a talk to act out first, in the order of js/acts.js (everyday talk first), then the rest.
  const nextUnit = (b, not) => bUnits(b).find(u => !uDone(u) && u.id !== not) || null;
  // A finished unit comes back to be said again after 1, 3, 7, 14 and 30 days (the same schedule as the words, on its own record b.<id>).
  const sayAgain = () => { const b = BOOKS().find(x => x.id === 'speaking'); return b ? bUnits(b).filter(u => actOf(u.id) && R.isDue(P['b.' + u.id], today())).sort((x, y) => P['b.' + x.id].n.localeCompare(P['b.' + y.id].n)) : []; };
  const againRow = l => (l.length ? stepRow('speaking', UI.speaking, 'Say it again', `${l[0].title} · 2 minutes`, `#unit/${l[0].id}/again`, l.length > 1 ? `1 of ${l.length}` : '') : '');
  const bookOf = id => BOOKS().find(b => bUnits(b).some(u => u.id === id));
  const strongLine = x => esc(x).replace(/\*(\S+)/g, '<b>$1</b>').replace(/ \| /g, ' <span class="pz">|</span> ');
  const plainLine = x => String(x).replace(/\*/g, '').replace(/ \| /g, ', ');
  function blockHtml(b, i) {
    const h = b.title ? `<h3>${esc(b.title)}</h3>` : '';
    switch (b.t) {
      case 'p': return `<p class="ub-p">${esc(b.text)}</p>`;
      case 'tip': return `<div class="ub-tip">${UI.bulb}<p>${esc(b.text)}</p></div>`;
      case 'say': return `<section class="card ub">${h || '<h3>Say it aloud</h3>'}${b.lines.map(x => `<button type="button" class="sayl" data-a="sayT" data-t="${esc(plainLine(x))}">${ICON.play}<span>${strongLine(x)}</span></button>`).join('')}</section>`;
      case 'pairs': return `<section class="card ub">${h || '<h3>Hear the difference</h3>'}<div class="prs"><span class="hd">${esc(b.a)}</span><span class="hd">${esc(b.b)}</span>${b.rows.map(r => r.map(w => `<button type="button" data-a="hearW" data-t="${esc(w)}">${esc(w)}</button>`).join('')).join('')}</div><p class="small kick">Tap a word to hear it. Say each pair aloud: the two must not sound the same.</p></section>`;
      case 'fix': return `<section class="card ub">${h || '<h3>Instead of this, say this</h3>'}${b.rows.map(r => `<div class="fx"><div class="fx-w"><i>✕</i><span>${esc(r[0])}</span></div><button type="button" class="fx-r" data-a="sayT" data-t="${esc(r[1])}"><i>✓</i><span>${esc(r[1])}</span></button><p>${esc(r[2])}</p></div>`).join('')}</section>`;
      case 'talk': { const first = b.lines[0][0]; return `<section class="card ub">${h || '<h3>How it sounds</h3>'}<div class="tk">${b.lines.map(r => `<div class="${r[0] === first ? '' : 'r'}"><small>${esc(r[0])}</small><button type="button" data-a="sayT" data-t="${esc(r[1])}">${esc(r[1])}</button></div>`).join('')}</div></section>`; }
      case 'frame': return `<section class="card ub">${h || '<h3>Your own lines</h3>'}${b.rows.map(r => `<div class="frm"><b>${esc(r[0]).replace(/_{3,}/g, '<u>&nbsp;</u>')}</b><button type="button" data-a="sayT" data-t="${esc(r[1])}">${esc(r[1])}</button></div>`).join('')}</section>`;
      case 'steps': return `<section class="card ub">${h || '<h3>The method</h3>'}<ol class="stp">${b.items.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ol></section>`;
      case 'mouth': return `<section class="card ub">${h || '<h3>The mouth</h3>'}<div class="mouthbox"><div class="mouthslot" data-mouth="${esc(b.id)}"></div><p class="grow" style="font-size:15px">${esc(b.text)}</p></div></section>`;
      case 'mail': return `<div class="ml ${b.kind === 'chat' ? 'chat' : ''} ${b.tone || ''}"><div class="mh">${b.tone ? `<span class="tone ${b.tone}">${b.tone === 'weak' ? 'Before' : 'After'}</span>` : ''}<b>${esc(b.subject || b.title || (b.kind === 'chat' ? 'Message' : ''))}</b></div><div class="mb">${b.lines.map(x => `<span>${esc(x)}</span>`).join('')}</div>${b.notes ? `<ul class="mn2">${b.notes.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`;
      case 'words': return `<section class="card ub">${h || '<h3>Words to say right</h3>'}${b.rows.map(r => `<div class="wr"><button type="button" data-a="hearW" data-t="${esc(r[0])}">${esc(r[0])}</button><code>${esc(r[1])}</code>${r[2] ? `<span>${esc(r[2])}</span>` : ''}</div>`).join('')}</section>`;
      default: return '';
    }
  }
  /* ---------------- A Speaking unit you act out (js/acts.js): Try, Learn, Build, Talk, Repeat ----------------
     One small part on the screen at a time. What the learner types in Build is the note a.<unit id> (JSON), so it is there
     next time. The other person's lines are spoken by the device voice in Talk only, and can be turned off. */
  const ACT_ST = {}, ACT_STEPS = ['Try', 'Learn', 'Build', 'Talk', 'Repeat'];
  function actUI(u, D, b, again) {
    const key = u.id + (again ? '/again' : ''), fresh = () => Object.assign({ p: 0, done: [0, 0, 0, 0, 0], t: null, l: 0, la: null, set: 0, k: 0, show: false, list: null, again: [], redo: false, end: false, run: 0, secs: 0, take: null, t0: Date.now() }, again ? { p: 3, done: [1, 1, 1, 0, 0], set: againSet() } : {});
    let tm = null, my = {}, st;
    try { my = JSON.parse(noteOf('a.' + u.id) || '{}') || {}; } catch (e) { my = {}; }
    // Saying it again: the places he wrote his own facts for take turns, or all of them if he wrote none.
    function againSet() { const all = D.sets.map((x, i) => i), own = all.filter(i => (my[i] || []).some(y => String(y || '').trim())), l = own.length ? own : all; return l[((P['b.' + u.id] || {}).v || 0) % l.length]; }
    st = ACT_ST[key]; if (!st || (again && st.done[4] && R.isDue(P['b.' + u.id], today()))) st = ACT_ST[key] = fresh();
    if (st.run === 1) st.run = 0;
    const mine = alive + 1, live = () => mine === alive, box = () => $('act');       // + 1: paint() starts a new view
    const set = () => D.sets[st.set], talk = () => set().talk || D.talk, list = () => st.list || talk().map((x, i) => i);
    const val = i => { const v = my[st.set] || [], any = v.some(x => String(x || '').trim()); return String(v[i] || '').trim().replace(/[.?!]+$/, '') || (any ? '...' : set().ex[i]); };
    const fillIn = t => t.replace(/\{(\d)\}/g, (m, i) => val(Number(i))).replace(/\.{4}/g, '...');
    const line = i => fillIn(set().lines[i]), said = x => (typeof x === 'string' ? fillIn(x) : [].concat(x).map(line).join(' '));
    const jobs = D.jobs || D.learn.map(x => x.j), go = (t, a) => `<button type="button" class="btn" id="ago" data-a="${a}">${t}</button>`;
    const lines = (l, js) => `<ol class="alines">${l.map((x, i) => `<li><small>${i + 1}. ${esc(js[i])}</small>${esc(x)}</li>`).join('')}</ol>`, built = () => lines(set().lines.map((x, i) => line(i)), jobs);
    const note = (ok, head, text) => `<div class="fb ${ok ? 'good' : 'bad'}" role="status"><p style="margin:0"><b>${head}</b> ${esc(text)}</p></div>`;
    const both = q => /^Both are correct/.test(q.w);          // correct English that is only weaker here is not marked red
    const backOn = () => { const x = P['b.' + u.id] || {}, d = x.n ? Math.round((new Date(`${x.n}T12:00:00`) - new Date(`${today()}T12:00:00`)) / 864e5) : 0; return `<p class="small kick">${d > 0 ? `This talk comes back on Home ${d === 1 ? 'tomorrow' : `in ${d} days`}, for 2 minutes, so that you do not forget it.` : x.r && x.l ? 'You said it on five different days. It stays with you now.' : ''}</p>`; };
    const quiet = () => Boolean(A.settings().actQuiet), hear = () => { if (!quiet() && st.p === 3 && !st.end && !st.show) A.speak(talk()[list()[st.k]].they.replace(/\s*\([^)]*\)/g, ' ').trim()); };
    const V = [
      () => { const c = st.t === null ? null : D.try[st.t], who = D.sets[0].who; return `<p class="ascene">${esc(D.scene)}</p><h2>${esc(D.ask)}</h2><div class="opts">${D.try.map((x, i) => `<button type="button" class="opt${st.t === i ? (x.ok ? ' right' : ' wrong') : ''}" id="at${i}" data-a="aTry" data-i="${i}">${esc(x.s)}</button>`).join('')}</div>${c ? `<div class="tk"><div><small>${esc(who)}</small><p>${esc(c.r)}</p></div></div>${note(c.ok, c.ok ? 'This works.' : 'Not the best start.', c.w)}${c.ok ? go(`Next: learn the ${D.learn.length} parts`, 'aNext') : '<p class="small kick">Try another one.</p>'}` : ''}`; },
      () => { const q = D.learn[st.l], d = st.la !== null; if (!q) return `<h2>Your sentences, all together</h2>${lines(D.learn.map(x => x.o[x.a]), D.learn.map(x => x.j))}${go('Next: use your own facts', 'aNext')}`; return `<p class="small kick">Part ${st.l + 1} of ${D.learn.length}</p><h2>${esc(q.j)}</h2><p class="small">Which one is better here?</p><div class="opts">${q.o.map((x, i) => `<button type="button" class="opt${d && i === q.a ? ' right' : d && st.la === i ? (both(q) ? ' chosen' : ' wrong') : ''}" data-a="aPick" data-i="${i}"${d ? ' disabled' : ''}>${esc(x)}</button>`).join('')}</div>${d ? note(st.la === q.a || both(q), st.la === q.a ? 'Right.' : both(q) ? 'This is correct, but there is a better one here.' : 'Not this one.', st.la === q.a ? q.w : q.w.replace(/^Both are correct\. (?:But )?(.)/, (m, c) => c.toUpperCase())) + go('Next', 'aLearn') : ''}`; },
      () => { const seen = new Set(), v = my[st.set] || []; return `<h2>Now use your own facts</h2><p class="small">Fill all the gaps. Or leave them all empty to use the example.</p>${D.sets.length > 1 ? `<div class="chips wrap" role="group" aria-label="Choose a place">${D.sets.map((x, i) => `<button type="button" class="achip" id="as${i}" data-a="aSet" data-i="${i}" aria-pressed="${i === st.set}">${esc(x.name)}</button>`).join('')}</div>` : ''}${set().lines.map(l => `<div class="afill">${l.split(/(\{\d\})/).map(p => { const m = /^\{(\d)\}$/.exec(p); if (!m) return p.trim() && !/^[.,?!: ]+$/.test(p) ? `<span>${esc(p.trim().replace(/^[.,?!:]\s*/, ''))}</span>` : ''; const i = Number(m[1]), ex = set().ex[i]; if (seen.has(i)) return `<b data-ref="${i}">${esc(v[i] || ex)}</b>`; seen.add(i); return `<input class="inp" data-gap="${i}" style="flex:${ex.length < 11 ? '0 1 130px' : '1 1 190px'}" aria-label="Gap, for example: ${esc(ex)}" placeholder="${esc(ex)}" value="${esc(v[i] || '')}" autocomplete="off">`; }).join('')}</div>`).join('')}${go(`Next: talk to ${esc(set().who)}`, 'aNext')}`; },
      () => { const who = esc(set().who), l = list(); if (st.end) return `<h2>You finished the talk</h2><p>${st.redo ? 'You got stuck, came back and tried again. That is how it gets easier.' : `You answered ${who} every time.`}</p>${go('Next: say it without help', 'aNext')}<button type="button" class="link" data-a="aTalk">Talk to ${who} again</button>`; const x = talk()[l[st.k]], bub = (n, t, me) => `<div class="${me ? 'r' : ''}"><small>${n}</small><p>${esc(t)}</p></div>`, prev = st.k && !st.list ? talk()[l[st.k - 1]] : null; return `<div class="between"><span class="small kick">${st.list ? 'Once more: ' : ''}${st.k + 1} of ${l.length}</span>${A.canListen ? `<button type="button" class="link" id="asnd" data-a="aSound">${quiet() ? 'Sound is off' : 'Sound is on'}</button>` : ''}</div><div class="tk">${prev ? bub(who, prev.they) + bub('You', said(prev.say), 1) : ''}${bub(who, x.they)}${st.show ? bub('You could say', said(x.say), 1) : ''}</div>${st.show ? (typeof x.say === 'string' ? '<p class="small kick">This is only an example. Your own true answer is just as good.</p>' : '') + '<p><b>Did you say something like this?</b></p><div class="two"><button type="button" class="btn ghost" id="ago" data-a="aSaid">Yes</button><button type="button" class="btn ghost" data-a="aStuck">I got stuck</button></div>' : `<div class="acue"><b>Your turn. Say it aloud.</b><br>${esc(x.cue)}</div>${go('I said it. Show the sentence', 'aShow')}`}`; },
      () => { const who = esc(set().who), nx = nextUnit(b, u.id); if (st.done[4]) return `<div class="donehero">${UI.check}<h2>${again ? 'You said it again' : 'Unit done'}</h2></div>${backOn()}${again ? '' : `<p>You can now say:</p>${built()}<p><b>${esc(D.use)}</b></p>`}${again && sayAgain().length ? `<a class="btn" href="#unit/${sayAgain()[0].id}/again">Say again: ${esc(sayAgain()[0].title)}</a>` : again ? '<a class="btn" href="#library">Back to Library</a>' : nx ? `<a class="btn" href="#unit/${nx.id}">Next: ${esc(nx.title)}</a>` : ''}<button type="button" class="link" data-a="aRestart">${again ? 'Say it once more' : 'Do this unit again'}</button>`; if (st.run === 1) return `<h2>Say it all now</h2><p class="aclock" id="aclk" aria-hidden="true">${st.secs}</p><div class="acue">${jobs.map(esc).join('. ')}.</div>${go(A.recording() ? 'Stop recording' : 'I am done', 'aStop')}`; if (st.run === 2) return `<h2>You took ${plural(st.secs, 'second')}</h2>${st.take ? '<button type="button" class="btn ghost" data-a="aPlay">Listen to yourself</button>' : ''}<p>Compare with your sentences:</p>${built()}<div>${D.checks.map(x => `<label class="ck"><input type="checkbox"><span>${esc(x)}</span></label>`).join('')}</div>${go(again ? 'Finish' : 'Finish the unit', 'aFin')}<button type="button" class="link" data-a="aAgain">Say it once more</button>`; return `<h2>Now say it all without help</h2><p>Look away from the screen. Say your sentences to ${who} in one go. It takes about ${esc(D.time)}.</p>${A.canRecord ? `${go(`${ICON.mic} Start and record`, 'aRec')}<button type="button" class="link" data-a="aRun">Start without recording</button>` : go('Start', 'aRun')}`; },
    ];
    const draw = focus => {
      if (!box()) return;
      if (!(st.p === 4 && st.run === 1)) { clearInterval(tm); tm = null; }
      box().innerHTML = `<nav class="asteps" aria-label="Steps of this unit">${ACT_STEPS.map((x, i) => `<button type="button" data-a="aStep" data-i="${i}" class="${st.done[i] ? 'ok' : ''}"${i === st.p ? ' aria-current="step"' : ''}>${st.done[i] ? '✓ ' : ''}${x}</button>`).join('')}</nav><section class="card abox" data-c="${b.id}" aria-live="polite">${V[st.p]()}</section>`;
      const g = $('ago'); if (focus && g) g.focus({ preventScroll: focus === 'top' });
      if (focus === 'top') { const y = box().getBoundingClientRect().top + scrollY - 70; if (scrollY > y) scrollTo(0, Math.max(0, y)); }
    };
    const halt = () => { A.stop(); A.stopPlay(); if (A.recording()) A.recCancel(); if (st.run === 1) st.run = 0; };
    const talk0 = () => Object.assign(st, { k: 0, show: false, list: null, again: [], redo: false, end: false });
    const turn = () => { draw('top'); hear(); };
    const step = () => { st.show = false; st.k++; if (st.k >= list().length) { if (st.again.length) { st.list = st.again; st.again = []; st.k = 0; } else st.end = true; } turn(); };
    const run = () => { st.run = 1; st.secs = 0; draw('top'); const from = Date.now(); clearInterval(tm); tm = setInterval(() => { if (!live()) { clearInterval(tm); return; } st.secs = Math.round((Date.now() - from) / 1000); const c = $('aclk'); if (c) c.textContent = st.secs; }, 250); };
    const acts = {
      aStep: t => { halt(); st.p = Number(t.dataset.i); turn(); },
      aNext: () => { halt(); st.done[st.p] = 1; st.p++; turn(); },
      aTry: t => { st.t = Number(t.dataset.i); draw(); ($('ago') || $('at' + st.t)).focus(); },
      aPick: t => { st.la = Number(t.dataset.i); draw(1); },
      aLearn: () => { st.la = null; st.l++; draw('top'); },
      aSet: t => { st.set = Number(t.dataset.i); talk0(); draw(); $('as' + st.set).focus(); },
      aSound: () => { A.saveSettings({ actQuiet: !quiet() }); if (quiet()) A.stop(); draw(); hear(); $('asnd').focus(); },
      aShow: () => { A.stop(); st.show = true; draw(1); },
      aSaid: step,
      aStuck: () => { st.redo = true; st.again.push(list()[st.k]); step(); },
      aTalk: () => { talk0(); turn(); },
      aRun: () => { st.take = null; run(); },
      async aRec() { st.take = null; try { await A.recStart(); } catch (e) { toast(e.message); } if (!live() || st.p !== 4) { A.recCancel(); return; } run(); },
      async aStop() { if (A.recording()) { const tk = await A.recStop(); if (!live()) return; st.take = tk || null; } st.run = 2; draw('top'); },
      aPlay: () => { if (st.take) A.play(st.take.blob); },
      aAgain: () => { halt(); st.run = 0; draw('top'); },
      aFin: () => {
        A.stopPlay(); st.done[4] = 1; const mins = Math.min(60, Math.max(1, Math.round((Date.now() - st.t0) / 60000)));
        // The first time starts the schedule. On its day, a talk without a stuck turn moves it on; a stuck one brings it back tomorrow.
        const old = P['b.' + u.id];
        if (!old) P['b.' + u.id] = R.start({ t: mins }, today());
        else if (R.isDue(old, today())) R.review(old, !st.redo, today());
        else if (!old.n && !old.l) R.start(old, today());
        saveP();
        logIt({ slug: 'b.' + u.id, k: 'speak', mins }); draw('top'); celebrate();
      },
      aRestart: () => { halt(); st = ACT_ST[key] = fresh(); draw('top'); },
    };
    const start = () => {
      draw(); if (again) hear();
      box().addEventListener('input', e => {
        const t = e.target; if (!t.dataset.gap) return;
        const v = my[st.set] = my[st.set] || []; v[t.dataset.gap] = t.value.slice(0, 200);
        box().querySelectorAll(`[data-ref="${t.dataset.gap}"]`).forEach(x => { x.textContent = t.value || set().ex[t.dataset.gap]; });
        setNote('a.' + u.id, Object.values(my).some(x => x.some(y => y && y.trim())) ? JSON.stringify(my) : '');
      });
    };
    return { acts, start };
  }
  function viewUnit(id, sub) {
    const b = bookOf(id); if (!b) return false;
    const all = bUnits(b), k = all.findIndex(u => u.id === id), u = all[k], nxt = all[k + 1], st = P['b.' + u.id], part = b.parts.find(p => p.units.includes(u));
    // The unit's task is the shared "Now you" card (taskUI, in the grammar section): the text is the note u.<unit id>.
    const t = u.task, TK = taskUI([t], { saved: () => noteOf('u.' + u.id), onDone: (k, task, text) => { if (task.kind === 'write') setNote('u.' + u.id, text); logIt({ slug: 'b.' + u.id, k: task.kind === 'speak' ? 'speak' : 'write' }); } });
    const taskCard = TK.html(0), act = actOf(u.id), AV = act ? actUI(u, act, b, sub === 'again') : null;
    paint(`<div data-c="${b.id}"><p class="kick">${AV && sub === 'again' ? 'Say it again' : esc(b.name)} · ${esc(part.name)} · ${k + 1} of ${all.length}${st && st.k ? ` · best ${st.k[0]} of ${st.k[1]}` : ''}</p><h1>${esc(u.title)}</h1></div>
      ${AV ? '<div id="act" class="act"></div><details class="more" id="umore"><summary>More on this: examples, common mistakes and questions</summary><div>' : ''}
      ${why1(u.why, b.id)}
      <nav class="glinks onlyph" data-c="${b.id}"><a href="#" data-a="jump" data-to="upr">Practise · ${u.practice.length}</a><a href="#" data-a="jump" data-to="task0">${t.kind === 'speak' ? 'Your turn: say it' : 'Your turn: write it'}</a></nav>
      <div class="unit2" data-c="${b.id}"><div>${u.blocks.map(blockHtml).join('')}</div>
      <div><section class="card ub" id="upr"><h3>Practise</h3><p class="small kick" style="margin:0">${esc(u.goal)}</p><div id="run"><button type="button" class="btn" data-a="practise">Practise · ${plural(u.practice.length, 'question')}</button></div></section>${taskCard}
      <div class="two">${nxt ? `<a class="btn ghost" href="#unit/${nxt.id}">Next unit</a>` : '<span></span>'}<a class="btn ghost" href="#book/${b.id}">All of ${esc(b.name)}</a></div></div></div>${AV ? '</div></details>' : ''}`, Object.assign({
      practise: () => {
        const t0 = Date.now();
        RUN = Runner($('run'), u.practice, { label: 'Question', src: 'book', again: true,
          onItem: (it, ok) => { if (!ok) { EN.bankAdd(P, it.id, today()); saveP(); } },
          onFlag: it => { EN.bankDrop(P, it.id); saveP(); },
          onEnd: r => {
            RUN = null; const old = P['b.' + u.id], mins = Math.max(1, Math.round((Date.now() - t0) / 60000));
            if (!old || !old.k || r.right >= old.k[0]) P['b.' + u.id] = Object.assign({ s: true, d: today(), r: true, v: 0, n: null }, old, { t: mins, k: [r.right, r.total] }); saveP();
            logIt({ slug: 'b.' + u.id, k: 'unit', mins, right: r.right, total: r.total });
            $('run').innerHTML = `<div class="donehero">${UI.check}<h2>${r.right} of ${r.total}</h2><p>right the first time. The unit is marked done; a wrong answer returns in your reviews.</p></div>`;
            celebrate();
          } });
      },
      jump: t => { const n = $(t.dataset.to); if (n) n.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); },
    }, sayActs, TK.acts, AV ? AV.acts : {}));
    if (AV) AV.start();
    view.querySelectorAll('[data-mouth]').forEach(el => EN.anim.mouth(el, el.dataset.mouth));
    return true;
  }
  // Words a machine did not catch in the last readings, without the small words it always guesses.
  const SMALLW = new Set('a an the it is are am was were be to of in on at for and or but i you he she we they my your his her our their this that with as by from not do does did have has had will can'.split(' '));
  function troubleWords() {
    const tally = {}; LOG.hist.filter(e => e.k === 'read').slice(-30).forEach(e => (e.m || []).forEach(w => { if (!SMALLW.has(w)) tally[w] = (tally[w] || 0) + 1; }));
    return Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 12);
  }
  // The Speaking list: what is next, then the groups, closed except the one he is in.
  function viewSpeaking(b) {
    const all = bUnits(b), done = all.filter(uDone).length, nx = nextUnit(b); let n = 0;
    paint(`<div data-c="speaking"><p class="kick">${done} of ${all.length} units done</p><h1>${esc(b.name)}</h1></div>
      ${nx ? `<section class="card snext" data-c="speaking"><p class="kick">${done ? 'Next' : 'Start here'} · unit ${all.indexOf(nx) + 1} · about 10 minutes</p><h2>${esc(nx.title)}</h2><p>${esc(CAN[nx.id])}.</p><a class="btn" href="#unit/${nx.id}">${done ? 'Continue' : 'Start'}</a></section>` : '<p class="msg good">You have done every unit. Open any of them again when you need it.</p>'}
      ${b.parts.map((p, i) => { const k = p.units.filter(uDone).length, open = OPENG[i] === undefined ? p.units.includes(nx) : OPENG[i];
        return `<details class="grp sgrp" data-c="speaking" data-g="${i}"${open ? ' open' : ''}><summary><span class="grow">${esc(p.name)}</span>${k === p.units.length ? `<span class="okt">${UI.check}</span>` : ''}<span class="kick">${k} of ${p.units.length} done</span></summary><div>${why1(p.note, 'speaking')}<div class="lst days">${p.units.map(u => { n++; return `<a href="#unit/${u.id}"${u === nx ? ' class="nx"' : ''}><span class="dn">${n}</span><div class="grow"><b>${esc(u.title)}</b><div class="small kick">${esc(CAN[u.id])}</div></div>${uDone(u) ? `<span class="okt" role="img" aria-label="Done">${UI.check}</span>` : u === nx ? '<span class="tag">Next</span>' : ''}</a>`; }).join('')}</div></div></details>`; }).join('')}
      ${why1(b.about, 'speaking')}`, {});
    view.querySelectorAll('.sgrp > summary').forEach(x => x.addEventListener('click', () => { const g = x.parentNode; OPENG[g.dataset.g] = !g.open; }));
    return true;
  }
  function viewBook(id) {
    const b = BOOKS().find(x => x.id === id); if (!b) return false;
    if (id === 'speaking' && EN.ACT_LIST) return viewSpeaking(b);
    const all = bUnits(b), done = all.filter(uDone).length, nx = nextUnit(b); let n = 0;
    const trouble = b.id === 'sounds' ? troubleWords() : [];
    paint(`<div data-c="${b.id}"><p class="kick">${done} of ${all.length} units done · about 10 minutes each</p><h1>${esc(b.name)}</h1></div>
      ${why1(b.about, b.id)}
      ${nx ? `<div class="stepz">${stepRow(b.id, UI[b.id], `${done ? 'Continue' : 'Start'}: unit ${all.indexOf(nx) + 1}`, nx.title, `#unit/${nx.id}`)}</div>` : '<p class="msg good">You have done every unit. Open any again: your best score is kept.</p>'}
      ${trouble.length ? `<section class="card" data-c="sounds"><h2>Words a machine did not catch</h2><div class="withs">${trouble.map(([w, k]) => `<span>${esc(w)}${k > 1 ? ` · ${k}` : ''}</span>`).join('')}</div><p class="small kick">From your last readings aloud. Find their sounds below.</p></section>` : ''}
      <div class="chips">${b.parts.map((p, i) => `<a href="#book/${b.id}" data-a="jump" data-i="${i}">${esc(p.name)}</a>`).join('')}</div>
      ${b.parts.map((p, i) => `<section class="card" style="gap:0" id="part-${i}" data-c="${b.id}"><div style="padding-bottom:4px"><h2>${esc(p.name)}</h2><p class="small kick">${esc(p.note)}</p></div><div class="lst days">${p.units.map(u => { n++; const st = P['b.' + u.id]; return `<a href="#unit/${u.id}"><span class="dn">${n}</span><div class="grow"><b>${esc(u.title)}</b></div>${st ? `<span class="okt">${UI.check}</span>` : ''}</a>`; }).join('')}</div></section>`).join('')}`, {
      jump: t => { const el = $('part-' + t.dataset.i); if (el) el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); },
    });
    return true;
  }
  /* ---------------- Home, Library, Practice ---------------- */
  const readSet = () => new Set(LOG.hist.filter(e => e.k === 'read').map(e => e.slug));
  const listsDone = () => LISTS().reduce((a, l) => { const st = P['q.' + l.id]; return a + (st && st.k ? st.k[0] : 0); }, 0);
  const listsAll = () => LISTS().reduce((a, l) => a + EN.listRows(l).length, 0);
  // The parts of the course, each with one figure that is the same on every page.
  function CATS() {
    const c = EN.counts(P, today()), topics = TOPICS(), seen = readSet(), pas = (EN.PASSAGES || []).flatMap(x => x.passages), wt = wordTotals();
    const out = [
      ...(LESSONS ? [{ id: 'lesson', name: 'Lessons', sub: 'Learn what to say at work, one situation at a time', href: '#path', done: c.days, of: EN.TOTAL_DAYS, unit: 'lessons done' }] : []),
      { id: 'grammar', name: 'Grammar', sub: 'A course of its own: rules, contrasts, sound, practice', href: '#grammar', done: topics.filter(t => gStat(t).done || gKnown(t)).length, of: topics.length, unit: 'topics done' },
      { id: 'words', name: 'Words', sub: 'Words and phrases for work and life', href: '#words', done: wt.started, of: wt.all, unit: 'started' },
    ];
    BOOKS().forEach(b => { const all = bUnits(b); out.push({ id: b.id, name: b.name, sub: b.tag, href: '#book/' + b.id, done: all.filter(uDone).length, of: all.length, unit: 'units done' }); });
    out.push({ id: 'read', name: 'Read aloud', sub: 'Longer passages to train your voice', href: '#read', done: pas.filter(x => seen.has('p.' + x.id)).length, of: pas.length, unit: 'read' });
    out.push({ id: 'lists', name: 'Lists', sub: 'Verb forms, prepositions, spellings', href: '#lists', done: listsDone(), of: listsAll(), unit: 'rows learnt' });
    return out;
  }
  const n0 = n => n.toLocaleString();
  function viewSimple() {
    const l = coreTopics(), cur = l.find(t => coreLeft(t)), x = cur && coreLeft(cur), i = l.indexOf(cur), due = dueCount(), name = noteOf('l.name').split(' ')[0], hour = new Date().getHours();
    const hero = !cur
      ? `<section class="hero gr"><p class="hk">All ${l.length} topics are done</p><h1>Well done</h1><p class="hs">Keep your reviews going. To learn more, show everything again in Settings.</p><a class="btn" href="#settings">Open Settings</a></section>`
      : `<section class="hero gr"><p class="hk">Topic ${i + 1} of ${l.length} · ${esc(tName(cur))}</p><h1>${x.k === 'step' ? esc(cur.steps[x.n - 1].name) : x.k === 'practice' ? 'Practise it' : 'Now say it'}</h1><p class="hs">${x.k === 'step' ? `Step ${x.n} of ${x.of}. Do 2 or 3 steps a day.` : x.k === 'practice' ? 'All the steps are done. Now a few questions.' : 'A few sentences aloud about your own life.'}</p><a class="btn" href="#grammar/t/${cur.id}/${x.k === 'step' ? 's' + x.n : x.k === 'practice' ? 'p' : 'task'}">${x.k === 'step' && x.n === 1 ? 'Start' : 'Continue'}</a></section>`;
    paint(`<p class="kick">${hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'}${name ? ', ' + esc(name) : ''}</p>${hero}
      ${due ? `<button type="button" class="btn ghost" data-a="review">Review ${plural(due, 'answer')} from before</button>` : ''}
      <section class="card" data-c="grammar"><h2>Your ${l.length} topics</h2><div class="lst">${l.map((t, k) => { const y = coreLeft(t), g = EN.grSteps(P, t); return `<a href="#grammar/t/${t.id}"><span class="dn">${k + 1}</span><div class="grow"><b>${esc(tName(t))}</b><div class="small kick">${esc(t.title)}</div></div>${!y ? `<span class="okt">${UI.check}</span>` : g.count ? `<span class="small kick">${y.k === 'step' ? `${g.count} of ${g.n}` : y.k === 'practice' ? 'Practise' : 'Say it'}</span>` : `<span class="chev">${UI.chev}</span>`}</a>`; }).join('')}</div></section>`, { review: () => startReview() });
  }
  // Where the progress is kept, said plainly: a red bar while it is only in this browser or the last send failed.
  const savedHtml = () => {
    const Y = self.EH && EH.sync; if (!Y) return '';
    const st = Y.status(), bar1 = (t, l) => `<div class="savebar"><p>${t}</p><a href="../../index.html#sync">${l}</a></div>`;
    if (!Y.connected()) return bar1('<b>Not saved online.</b> Your progress is only in this browser.', 'Save it online');
    if (st.state === 'error') return bar1(`<b>Not saved online.</b> ${esc(st.error || '')}`, 'Open');
    if (st.state === 'offline') return '<p class="small kick" style="margin:0">Offline. Your progress is kept here and sent later.</p>';
    return `<p class="small kick" style="margin:0">${st.last ? 'Saved online.' : 'Saving online...'}</p>`;
  };
  if (self.EH && EH.sync) EH.sync.on(() => { const b = $('saved'); if (b) b.innerHTML = savedHtml(); });
  // There is no Home page (removed 2026-12-26, the owner's request): Library is the first page, with the one next step on top.
  // #home and #today still work and open it. Only the course of eight topics (simple) has a Home of its own.
  function viewHome() { if (simple()) viewSimple(); else viewLibrary(); }
  function viewLibrary() {
    const x = nextThing(), info = thingInfo(x), due = dueCount();
    const nextRow = x.k === 'unit' ? stepRow(info.c, UI[info.c] || UI.speaking, info.title, `Your next speaking unit · ${info.mins} minutes`, `#unit/${x.u.id}`) : x.k === 'end' ? '' : `<section class="card" data-c="${info.c}"><p class="kick" style="margin:0">${esc(info.title)}</p><p style="margin:0">${esc(info.sub)}</p>${nextBtn(x)}</section>`;
    paint(`<h1>Library</h1><div id="saved">${savedHtml()}</div>
      <div class="stepz">${nextRow}${LESSONS ? '' : againRow(sayAgain())}${due ? stepRow('practice', UI.practice, `Review ${n0(due)}`, 'Words and mistakes that are due now', '#practice') : ''}</div>
      <form class="search" onsubmit="return false"><input class="inp" id="q" type="search" placeholder="Search a word, a rule, a phrase" aria-label="Search the course" data-enter="find" ${NOFIX}><button type="button" data-a="find" aria-label="Search">${UI.search}</button></form>
      <div class="cats">${CATS().map(x => `<a class="cat" data-c="${x.id}" href="${x.href}"><span class="ic">${UI[x.id]}</span><b>${esc(x.name)}</b><span class="sub">${esc(x.sub)}</span>${bar(x.done, x.of)}<span class="num">${n0(x.done)} of ${n0(x.of)} ${x.unit}</span></a>`).join('')}</div>`, Object.assign(seqActs(), { find: () => { const q = $('q').value.trim(); if (q.length >= 2) location.hash = '#find/' + encodeURIComponent(q); } }));
  }
  function viewLists() {
    paint(`<div data-c="lists"><p class="kick">${LISTS().length} lists · ${n0(listsDone())} of ${n0(listsAll())} rows learnt</p><h1>Lists</h1></div>
      ${why1('Some English cannot be worked out: it has to be known. Which form, which small word, which spelling. Ten rows at a time, said aloud, put it in your mouth for good.', 'lists')}
      <section class="card" style="gap:0" data-c="lists"><div class="lst">${LISTS().map(l => { const k = EN.listRows(l).length, st = P['q.' + l.id], d = st && st.k ? st.k[0] : 0; return `<a href="#grammar/l/${l.id}"><div class="grow"><b>${esc(l.name)}</b><div class="small kick">${k} rows${l.quiz ? ' · with a quiz' : ''}${d && d < k ? ` · ${d} learnt` : ''}</div></div>${d >= k ? `<span class="okt">${UI.check}</span>` : `<span class="chev">${UI.chev}</span>`}</a>`; }).join('')}</div></section>`, {});
  }
  function viewPractice() {
    const due = dueCount(), c = EN.counts(P, today());
    // The open mistakes, once per answer: two questions with the same answer are one thing to learn.
    const seen = new Map();
    Object.entries(P).filter(([u, st]) => u.startsWith('x.') && st && st.s && !st.r && !st.f).forEach(([u, st]) => { const it = getItem(u.slice(2)); const k = it ? EN.answerText(it) : u.slice(2), key = k.toLowerCase(); const o = seen.get(key); if (o) { o.m += st.m || 1; o.v = Math.min(o.v, st.v || 0); } else seen.set(key, { t: k, m: st.m || 1, v: st.v || 0 }); });
    const open = [...seen.values()].sort((a, b) => b.m - a.m);
    paint(`<div><p class="kick">What you learnt comes back here until it stays</p><h1>Practice</h1></div>
      <section class="revcard" data-c="practice"><div class="grow"><p class="kick">Review</p><b class="big">${n0(due)}</b><span>${due ? `due now · words and mistakes, ${REV_RUN} at a time` : 'Nothing due. Each word and mistake comes back after 1, 3, 7, 14 and 30 days.'}</span></div>${due ? `<button type="button" class="btn" data-a="review">Start</button>` : ''}</section>
      ${open.length ? `<details class="grp" data-c="speaking"><summary><span class="grow">Mistakes still to clear</span><span class="kick">${open.length}</span></summary><p class="small kick" style="margin:0 0 4px">Each one leaves after three right answers in your reviews.</p><div class="lst">${open.slice(0, 60).map(o => `<div><div class="grow"><b>${esc(o.t)}</b><div class="small kick">missed ${o.m} ${o.m === 1 ? 'time' : 'times'} · right ${o.v} of 3</div></div></div>`).join('')}</div></details>` : ''}
      <div class="sec"><h2>Speaking</h2></div>
      <div class="stepz">
        ${againRow(sayAgain())}
        ${CF() ? stepRow('interview', CI.interview, 'Mock interview', `A question spoken aloud, a timer, a surprise follow-up · ${IVG().questions.length} questions`, '#interview') : ''}
        ${stepRow('talk', UI.talk, 'Talk partner', 'Ten minutes of real talk with ChatGPT or Claude, and its report', '#talk')}
        ${CF() ? stepRow('diary', CI.diary, 'Voice diary', LESSONS ? 'The same one-minute talk at the start and after lessons 48, 96 and 144' : 'The same one-minute talk, now and again later', '#diary') : ''}
      </div>
      <div class="sec"><h2>Play</h2></div>
      <div class="stepz">${stepRow('play', UI.play, 'Games', 'Word sprint, pairs, sentence rush, verb forms: three minutes each', '#play')}</div>
      <p class="small kick">${c.cleared ? `${n0(c.cleared)} mistakes cleared so far.` : ''}</p>`, {
      review: () => startReview(),
    });
  }
  function viewFind(q) {
    const term = decodeURIComponent(q || '').trim(), t = term.toLowerCase(), hit = s => String(s || '').toLowerCase().includes(t), out = [];
    if (t.length >= 2) {
      Object.keys(GR().terms).forEach(k => { if (k.includes(t) || (t.endsWith('s') && k === t.slice(0, -1))) out.push(['grammar', `#grammar/terms/${encodeURIComponent(k)}`, k, GR().terms[k], 'Grammar word']); });
      BOOKS().forEach(b => bUnits(b).forEach(u => { if (hit(u.title) || hit(u.why) || hit(u.goal)) out.push([b.id, `#unit/${u.id}`, u.title, u.goal, b.name]); }));
      VOC().forEach(l => vAll(l).map(x => x.w).forEach(w => { if (hit(w.w) || (t.length > 3 && hit(vMean(w)))) out.push(['words', `#words/w/${w.id}`, w.w, vMean(w), 'Word']); }));
      LISTS().forEach(l => { if (hit(l.name)) out.push(['lists', `#grammar/l/${l.id}`, l.name, l.about, 'List']); l.groups.forEach(g => g.rows.forEach(r => { if (r.slice(0, 2).some(c => c.toLowerCase().split(/[^a-z'-]+/).includes(t))) out.push(['lists', `#grammar/l/${l.id}`, r.slice(0, l.cols.length - 1).join(' · '), `${l.name}: ${r[r.length - 1]}`, 'List']); })); });
      (EN.PASSAGES || []).forEach(c => c.passages.forEach(x => { if (hit(x.title)) out.push(['read', `#read/p/${x.id}`, x.title, x.focus, 'Reading']); }));
      if (LESSONS) Object.values(EN.DAYS).forEach(d => { if (hit(d.title) || hit(d.pattern.name)) out.push(['lesson', `#day/${d.n}`, `Lesson ${d.n}: ${d.title}`, d.pattern.name, 'Lesson']); });
    }
    const gh = t.length >= 2 ? EN.grFind(GR(), term, 8) : [], found = gh.length + out.length;
    const exact = out.filter(r => r[2].toLowerCase() === t), rest = out.filter(r => r[2].toLowerCase() !== t), shown = exact.concat(rest).slice(0, 60);
    const EX = ['since two years', 'explain me', 'deadline', 'th', 'articles', 'past'];
    const findAct = { find: () => { const v = $('q').value.trim(); if (v.length >= 2) location.hash = '#find/' + encodeURIComponent(v); } };
    const box = `<form class="search" onsubmit="return false"><input class="inp" id="q" type="search" value="${esc(term)}" placeholder="Search a word, a rule, a phrase" aria-label="Search the course" data-enter="find" ${NOFIX}><button type="button" data-a="find" aria-label="Search">${UI.search}</button></form>`;
    const chips = `<div class="chips wrap">${EX.map(x => `<a href="#find/${encodeURIComponent(x)}">${x}</a>`).join('')}</div>`;
    if (t.length < 2) { paint(`<div><p class="kick">Words, rules, phrases. Or type a sentence you are not sure of.</p><h1>Search</h1></div>${box}<p class="small kick">Try one of these:</p>${chips}`, findAct); const i = $('q'); if (i && !phone) i.focus(); return; }
    paint(`<div><p class="kick">${found ? `${found} found${out.length > 60 ? ', the first ones shown' : ''}` : `Nothing found for "${esc(term)}"`}</p><h1>Search</h1></div>
      ${box}
      ${found ? `<div class="stepz">${gh.map(grHitRow).join('')}${shown.map(r => `<a class="step" data-c="${r[0]}" href="${r[1]}"><span class="ic">${UI[r[0]]}</span><span class="grow"><b>${esc(r[2])}</b><span>${esc(String(r[3] || '').slice(0, 110))}</span></span><span class="mn">${esc(r[4])}</span></a>`).join('')}</div>` : `<p class="small kick">Try a shorter word, or one of these:</p>${chips}`}`, findAct);
  }
  // The top of the Progress page: honest numbers, the last four weeks, each part of the course, badges earned.
  function progressHead() {
    const c = EN.counts(P, today()), cats = CATS(), gc = cats.find(x => x.id === 'grammar'), sc = cats.find(x => x.id === 'speaking'), wt = wordTotals(), active = new Set(LOG.hist.map(e => e.d).filter(Boolean));
    const units = PLAN.WEEKS.filter(w => unitLessonsDone(w.n) && testDone(w.n)).length, revs = ANS.hist.filter(e => e.src === 'warm').length;
    // Four calendar weeks, Monday first, ending with this week. A darker square is a longer day.
    const mins = {}; LOG.hist.forEach(e => { if (e.d) mins[e.d] = (mins[e.d] || 0) + (Number.isFinite(e.mins) ? e.mins : 1); });
    const dow = (new Date(`${today()}T12:00:00`).getDay() + 6) % 7, start = R.addDays(today(), -dow - 21), days = Array.from({ length: 28 }, (_, i) => R.addDays(start, i));
    const last28 = days.filter(d => d <= today() && active.has(d)).length;
    const tile = (big, small) => `<div class="tl"><b>${esc(String(big))}</b><span>${esc(small)}</span></div>`;
    const B = [['lesson', 'First lesson', c.days >= 1], ['lesson', 'Unit 1', units >= 1], ['lesson', 'Stage 1', c.days >= 48], ['lesson', 'Stage 2', c.days >= 96], ['lesson', 'All 144', c.days >= 144], ['words', '100 words', c.words >= 100], ['words', '500 words', c.words >= 500], ['grammar', 'Full syllabus', gc.done >= gc.of && gc.of > 0], ['speaking', 'Ten book units', BOOKS().reduce((a, b) => a + bUnits(b).filter(uDone).length, 0) >= 10], ['star', 'Clean slate', c.cleared >= 20]].filter(b => b[2] && (LESSONS || b[0] !== 'lesson'));
    return `<div class="tiles c2">${LESSONS ? tile(`${c.days} of ${EN.TOTAL_DAYS}`, 'lessons done') + tile(`${units} of 24`, 'units done') : tile(`${sc.done} of ${sc.of}`, 'speaking units done') + tile(`${gc.done} of ${gc.of}`, 'grammar topics done')}${tile(n0(wt.started), 'words started')}${tile(n0(revs), 'review answers')}</div>
      <section class="card"><div class="between"><h2>The last four weeks</h2><span class="kick">${last28} ${last28 === 1 ? 'day' : 'days'} studied</span></div><div class="heat">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(x => `<span>${x}</span>`).join('')}${days.map(d => { const m = mins[d] || 0, fut = d > today(); return `<i class="${fut ? 'fut' : m >= 20 ? 'l3' : m >= 10 ? 'l2' : active.has(d) ? 'l1' : ''}${d === today() ? ' td' : ''}" title="${fmtDay(d)}${fut ? '' : `: ${m ? m + ' min' : 'no study'}`}"></i>`; }).join('')}</div><p class="small kick">A darker square is a longer study day. ${n0(active.size)} ${active.size === 1 ? 'day' : 'days'} studied in all.</p></section>
      <section class="card" style="gap:2px"><h2 style="padding-bottom:6px">The course</h2>${cats.map(x => `<a class="prow" data-c="${x.id}" href="${x.href}"><b>${esc(x.name)}</b>${bar(x.done, x.of)}<span>${n0(x.done)}/${n0(x.of)}</span></a>`).join('')}</section>
      ${grammarCard()}
      ${B.length ? `<section class="card"><h2>Earned</h2><div class="bdg">${B.map(b => `<div data-c="${b[0] === 'star' ? 'sounds' : b[0]}"><span class="ic">${UI[b[0]]}</span><b>${esc(b[1])}</b></div>`).join('')}</div></section>` : ''}`;
  }

  /* ---------------- Confidence, trained (js/confidence.js): the voice diary, the weekly mission, the mock interview ---------------- */
  //   voice diary   #diary, #diary/<v0|v8|v16|v24>. The take stays on this device (IndexedDB diary.<id>, with a small wave
  //                 for the picture); only its numbers are synced, as the note v.<id> (JSON: d, secs, wpm, long, p, u, w).
  //   missions      #mission, #mission/<week>. Done = the note m.wNN (the one-line note, or "Done.").
  //   interview     #interview, #interview/<id>. A run is P['iv.<id>'] (k: [ticked, of], c: runs); takes iv.<id>.a / .f on this device.
  const CF = () => EN.CONFIDENCE || null;
  const CI = {
    diary: svg('<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10M21 12h0"/>'),
    mission: svg('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    interview: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>'),
    lock: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  };
  Object.assign(UI, { diary: CI.diary, interview: CI.interview, mission: CI.mission });
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const json = s => { try { return JSON.parse(s); } catch (e) { return null; } };
  const playP = blob => new Promise(res => { A.play(blob, () => res(true)).then(ok => { if (!ok) res(false); }); });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  // The timer ring: f is the share used (0 to 1).
  const tring = (f, big, label, cls) => { const C = 2 * Math.PI * 52; return `<div class="tring ${cls || ''}"><svg viewBox="0 0 120 120"><circle class="tr" cx="60" cy="60" r="52"/><circle class="pr" cx="60" cy="60" r="52" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * f).toFixed(1)}"/></svg><div><b id="tbig">${esc(big)}</b><span>${esc(label)}</span></div></div>`; };
  const tringSet = (f, big, warn) => { const c = view.querySelector('.tring .pr'), b = $('tbig'); if (c) c.style.strokeDashoffset = (2 * Math.PI * 52 * f).toFixed(1); if (b) b.textContent = big; const r = view.querySelector('.tring'); if (r) r.classList.toggle('warn', Boolean(warn)); };
  // Loudness of a recording in n bars (0 to 100), for the picture of a take.
  const waveOf = (buf, n) => { if (!buf) return []; const d = buf.getChannelData(0), step = Math.max(1, Math.floor(d.length / n)), out = []; for (let i = 0; i < n; i++) { let s = 0; for (let j = i * step, e = Math.min(d.length, j + step); j < e; j += 4) s = Math.max(s, Math.abs(d[j])); out.push(s); } const top = Math.max(0.01, ...out); return out.map(v => Math.round(v / top * 100)); };
  const waveHtml = w => `<div class="wv" aria-hidden="true">${(w && w.length ? w : Array(36).fill(8)).map((v, i) => `<i style="--h:${Math.max(6, v)}%;--i:${i}"></i>`).join('')}</div>`;

  /* ----- the voice diary ----- */
  const diaryPts = () => (CF() ? CF().DIARY.points : []);
  const diaryOf = id => json(noteOf('v.' + id));
  const diaryOpen = pt => !pt.week || Boolean(P[EN.checkKey(pt.week)] && P[EN.checkKey(pt.week)].s) || EN.isDayDone(P, pt.week * 6);
  const numsHtml = v => `<div class="vnum"><span><b>${v && v.wpm ? v.wpm : '-'}</b>words a minute</span><span><b>${v && v.long !== undefined ? v.long : '-'}</b>long pauses</span><span><b>${v && v.u !== null && v.u !== undefined ? v.u + '%' : '-'}</b>understood</span></div>`;
  function viewDiary(id) {
    const D = CF() && CF().DIARY; if (!D) return false;
    const pt = D.points.find(x => x.id === id);
    if (pt && diaryOpen(pt)) { diaryRecord(D, pt); return true; }
    const got = D.points.map(x => ({ pt: x, v: diaryOf(x.id), open: diaryOpen(x) })), done = got.filter(x => x.v), first = done[0], last = done[done.length - 1];
    const delta = (a, b, unit, better) => { if (a === null || a === undefined || b === null || b === undefined) return ''; const d = b - a; if (!d) return `<span class="dl">same ${unit}</span>`; const good = better === 'up' ? d > 0 : better === 'down' ? d < 0 : null; return `<span class="dl${good === null ? '' : good ? ' up' : ' dn'}">${d > 0 ? '+' : ''}${d} ${unit}</span>`; };
    paint(`<div data-c="diary"><p class="kick">${done.length} of ${D.points.length} takes · the same one-minute talk</p><h1>Voice diary</h1></div>
      ${why1(D.why, 'diary')}
      <section class="card vq" data-c="diary"><span class="kick">The talk, every time</span><q>${esc(D.ask)}</q></section>
      <div class="vgrid" data-c="diary">${got.map(({ pt: x, v, open }) => `<section class="card vcol${v ? '' : open ? ' open' : ' locked'}"><div class="between"><b>${esc(x.name)}</b><span class="kick">${v ? fmtDay(v.d) : open ? 'open' : ''}</span></div>
        ${v ? `<button type="button" class="vplay" data-a="dPlay" data-id="${x.id}" aria-label="Play the ${esc(x.name)} take"><span class="round">${ICON.play}</span><span data-wave="${x.id}">${waveHtml(null)}</span></button>${numsHtml(v)}<p class="small kick">${v.secs ? `${v.secs} seconds` : ''}</p>`
          : open ? `<p class="small">${esc(x.when)}</p><a class="btn" href="#diary/${x.id}">${ICON.mic} Record it</a>`
          : `<div class="vlock">${CI.lock}<span class="small kick">${esc(x.when)}</span></div>`}</section>`).join('')}</div>
      ${done.length >= 2 ? `<section class="card" data-c="diary"><h2>Then and now</h2><p class="small kick">${esc(first.pt.name)} against ${esc(last.pt.name)}.</p><div class="dls">${delta(first.v.wpm, last.v.wpm, 'words a minute')}${delta(first.v.long, last.v.long, 'long pauses', 'down')}${delta(first.v.u, last.v.u, 'points understood', 'up')}</div><button type="button" class="btn ghost" data-a="dAll">${ICON.play} Play every take, oldest first</button><p class="small kick">Pace is best between 120 and 150 words a minute. Fewer long pauses means fewer searches for a word.</p></section>` : ''}
      <p class="small kick">Recordings stay on this device. Only the numbers are saved to your account, so another device shows the numbers without the sound.</p>`, {
      dPlay: async t => { const k = await A.loadTake('diary.' + t.dataset.id); if (!k) { toast('This take was recorded on another device'); return; } view.querySelectorAll('.vplay').forEach(b => b.classList.remove('on')); t.classList.add('on'); await playP(k.blob); t.classList.remove('on'); },
      dAll: async () => { const mine = alive; for (const x of done) { if (mine !== alive) return; const k = await A.loadTake('diary.' + x.pt.id); const b = view.querySelector(`.vplay[data-id="${x.pt.id}"]`); if (!k || !b) continue; b.classList.add('on'); b.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }); await playP(k.blob); b.classList.remove('on'); await sleep(500); } },
    });
    done.forEach(x => A.loadTake('diary.' + x.pt.id).then(k => { const el = view.querySelector(`[data-wave="${x.pt.id}"]`); if (el && k && k.meta && k.meta.wave) el.innerHTML = waveHtml(k.meta.wave); else if (el && !k) el.innerHTML = '<span class="small kick">on another device</span>'; }));
    return true;
  }
  function diaryRecord(D, pt) {
    const mine = alive + 1, old = diaryOf(pt.id), max = D.secs + 30;   // + 1: paint() below starts a new view
    let mode = 'ready', t0 = 0, tick = null, take = null, an = null, heard = null, why = '', v = null, msg = '', asked = false;
    const live = () => mine === alive;
    const body = () => {
      if (mode === 'ready' || mode === 'rec') return `<div class="vrec">${tring(mode === 'rec' ? 0 : 0, mode === 'rec' ? '0:00' : '1:00', mode === 'rec' ? 'talk to the end of a sentence' : 'one minute', mode === 'rec' ? 'on' : '')}
          <button type="button" class="btn${mode === 'rec' ? ' rec' : ''}" data-a="${mode === 'rec' ? 'dStop' : 'dRec'}"${A.canRecord ? '' : ' disabled'}>${mode === 'rec' ? `${ICON.stop} Stop` : `${ICON.mic} ${old ? 'Record it again' : 'Start talking'}`}</button></div>
        ${A.canRecord ? '' : '<p class="msg bad">This browser cannot record. Chrome, Edge, Firefox and Safari can.</p>'}${msg ? `<p class="msg bad">${esc(msg)}</p>` : ''}`;
      if (mode === 'busy') return '<p class="msg">Measuring your talk...</p>';
      const tiles = `<div class="tiles"><div class="tl"><b>${v.wpm || '-'}</b><span>words a minute${v.wpm ? '' : ': needs the words'}</span></div><div class="tl"><b>${v.long}</b><span>pauses of a second or more</span></div><div class="tl"><b>${v.u === null ? '-' : v.u + '%'}</b><span>understood${v.u === null ? ': confirm the words below' : ''}</span></div></div>`;
      const words = heard !== null ? `<section class="card"><b>What a machine heard</b><p class="small kick">Change any word it got wrong into what you really said, then tap the button. The share it got right is "understood".</p><textarea class="inp wide" id="dtext" rows="5" ${NOFIX}>${esc(heard)}</textarea><button type="button" class="btn ghost" data-a="dWords">This is what I said</button></section>`
        : `<section class="card"><b>No word check this time</b><p class="small kick">${esc(why || 'A machine could not listen.')} To get your pace anyway, type roughly what you said.</p><textarea class="inp wide" id="dtext" rows="4" placeholder="What you said, roughly" ${NOFIX}></textarea><button type="button" class="btn ghost" data-a="dWords">Count my words</button></section>`;
      return `<div class="donehero sm" data-c="diary">${UI.check}<h2>Saved: ${esc(pt.name)}</h2><p>${v.secs} seconds. ${v.long ? `${plural(v.long, 'long pause')}.` : 'No long pause.'}</p></div>${tiles}
        <div class="two"><button type="button" class="btn ghost" data-a="dMine">${ICON.play} Play my take</button>${diaryOf('v0') && pt.id !== 'v0' ? `<button type="button" class="btn ghost" data-a="dBoth">The first take, then now</button>` : `<button type="button" class="btn ghost" data-a="dAgain">Record again</button>`}</div>
        ${words}<a class="btn" href="#diary">See every take side by side</a>${pt.id === 'v0' ? '<a class="btn ghost" href="#library">Back to Library</a>' : ''}`;
    };
    const draw = () => { if (live()) $('dbody').innerHTML = body(); };
    const save = () => { setNote('v.' + pt.id, JSON.stringify(v)); };
    paint(`<div data-c="diary"><p class="kick">Voice diary · ${esc(pt.name)}</p><h1>Your one-minute talk</h1></div>
      <section class="card vq" data-c="diary"><span class="kick">Say it to the room, without reading</span><q>${esc(D.ask)}</q><button type="button" class="link" data-a="dHear">Hear the question</button></section>
      <section class="card" data-c="diary"><h2>Cover four things</h2><ol class="stp">${D.cover.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ol><p class="small kick">${esc(D.tip)}</p></section>
      <div id="dbody" data-c="diary"></div>`, {
      dHear: () => A.speak(D.ask),
      async dRec() {
        if (old && !asked && !confirm(`Replace your ${pt.name} take from ${fmtDay(old.d)}?`)) return;
        asked = true;
        msg = '';
        try { await A.recStart(); } catch (e) { msg = e.message; draw(); return; }
        if (!live()) { A.recCancel(); return; }
        mode = 'rec'; t0 = Date.now(); draw();
        clearInterval(tick); tick = setInterval(() => {
          if (!live() || mode !== 'rec') { clearInterval(tick); return; }
          const s = (Date.now() - t0) / 1000;
          tringSet(Math.min(1, s / D.secs), clock(s), s >= D.secs);
          if (s >= max) ACT.dStop();
        }, 250);
      },
      async dStop() {
        if (mode !== 'rec') return;
        clearInterval(tick); mode = 'busy'; draw();
        take = await A.recStop(); if (!live()) return;
        if (!take) { mode = 'ready'; msg = 'Nothing was recorded. Try again.'; draw(); return; }
        an = await A.analyse(take.blob); if (!live()) return;
        if (an && an.silent) { mode = 'ready'; msg = 'No voice was heard. Check the microphone and try again.'; draw(); return; }
        const span = an ? an.end - an.start : take.secs;
        v = { d: today(), secs: Math.round(take.secs), speak: Math.round(span), long: an ? an.pauses.filter(p => p.len >= 1).length : 0, p: an ? an.pauses.length : 0, wpm: null, u: null, w: null };
        A.saveTake('diary.' + pt.id, take.blob, { wave: waveOf(an && an.buffer, 36), secs: v.secs });
        save(); logIt({ slug: 'v.' + pt.id, k: 'diary', secs: v.secs }); mode = 'done'; draw(); celebrate();
        const tr = await A.transcribe(take, an); if (!live()) return;
        if (tr.text) { heard = tr.text; const n = EN.norm(tr.text).split(' ').filter(Boolean).length, pc = EN.pace(n, span); v.w = n; v.wpm = pc ? pc.wpm : null; save(); }
        else why = tr.why || '';
        draw();
      },
      dWords() {
        const said = $('dtext').value.trim(); if (!said) return;
        const n = EN.norm(said).split(' ').filter(Boolean).length, pc = EN.pace(n, v.speak || v.secs);
        v.w = n; v.wpm = pc ? pc.wpm : null;
        if (heard !== null) v.u = EN.scoreReading(EN.parseStory({ names: [], text: [said] }), heard).pct;
        save(); draw(); toast('Numbers saved');
      },
      dMine: () => { if (take) A.play(take.blob); },
      dBoth: async () => { const k = await A.loadTake('diary.v0'); if (k) await playP(k.blob); else toast('The first take was recorded on another device'); await sleep(500); if (take && live()) A.play(take.blob); },
      dAgain: () => { if (!confirm('Record it again? This take will be replaced.')) return; asked = true; A.stopPlay(); mode = 'ready'; heard = null; v = null; why = ''; ACT.dRec(); },
    });
    draw();
  }

  /* ----- the weekly mission ----- */
  const missionOf = w => (CF() ? CF().MISSIONS.find(m => m.week === w) || null : null);
  const missionNote = w => noteOf('m.w' + pad2(w));
  function viewMission(arg) {
    const C = CF(); if (!C) return false;
    const w = Number(arg), state = x => (missionNote(x) ? 'done' : skipped('m' + pad2(x)) ? 'skipped' : '');
    if (!w) {
      const n = C.MISSIONS.filter(m => missionNote(m.week)).length;
      paint(`<div data-c="mission"><p class="kick">${n} of ${C.MISSIONS.length} done in real life</p><h1>Missions</h1></div>
        ${why1(C.MISSION_WHY, 'mission')}
        ${PLAN.STAGES.map(st => `<details class="grp" data-c="mission"${C.MISSIONS.some(m => m.week >= st.weeks[0] && m.week <= st.weeks[1] && !state(m.week)) ? ' open' : ''}><summary><span class="grow">Stage ${st.n}: ${esc(st.name)}</span></summary><div class="lst">${C.MISSIONS.filter(m => m.week >= st.weeks[0] && m.week <= st.weeks[1]).map(m => { const note = missionNote(m.week), sk = state(m.week); return `<a href="#mission/${m.week}"><span class="dn${note ? ' ok' : ''}">${m.week}</span><div class="grow"><b>${esc(m.title)}</b><div class="small kick">${esc(note ? `"${note}"` : PLAN.WEEKS[m.week - 1].situation)}</div></div>${note ? `<span class="okt">${UI.check}</span>` : sk ? '<span class="tag">skipped</span>' : ''}</a>`; }).join('')}</div></details>`).join('')}`, {});
      return true;
    }
    const m = missionOf(w); if (!m) return false;
    const draw = () => {
      const note = missionNote(w);
      $('mnote').innerHTML = note ? `<div class="donehero sm" data-c="mission">${UI.check}<h2>Mission done</h2><p>"${esc(note)}"</p></div><a class="btn" href="#library">Back to Library</a><button type="button" class="link" data-a="mEdit">Change my note</button>`
        : `<label class="small" for="mtext"><b>Done it? One line on how it went</b></label><input class="inp wide" id="mtext" maxlength="160" placeholder="${esc(m.ph)}" data-enter="mDone" ${NOFIX}><button type="button" class="btn good" data-a="mDone">${UI.check} I did it</button>${skipped('m' + pad2(w)) ? '<p class="small kick">Skipped for now. It stays open here.</p>' : '<button type="button" class="link" data-a="mSkip">Skip it for now</button>'}`;
    };
    paint(`<div data-c="mission"><p class="kick">Unit ${w} mission · ${esc(PLAN.WEEKS[w - 1].situation)}</p><h1>${esc(m.title)}</h1></div>
      <section class="mhero" data-c="mission"><span class="mk2">Your mission</span><p>${esc(m.task)}</p></section>
      <section class="card ub" data-c="mission"><h3>Say it like this</h3>${m.lines.map(x => `<button type="button" class="sayl" data-a="sayT" data-t="${esc(x)}">${ICON.play}<span>${esc(x)}</span></button>`).join('')}</section>
      ${why1(m.why, 'mission')}
      <details class="more"><summary>No chance to do it?</summary><div><p>${esc(m.easier)}</p></div></details>
      <section class="card" id="mnote" data-c="mission"></section>
      <div class="two">${missionOf(w - 1) ? `<a class="btn ghost" href="#mission/${w - 1}">Unit ${w - 1}</a>` : '<span></span>'}${missionOf(w + 1) ? `<a class="btn ghost" href="#mission/${w + 1}">Unit ${w + 1}</a>` : '<span></span>'}</div>`, Object.assign({
      mDone: () => { const v = ($('mtext') ? $('mtext').value : '').trim().replace(/\s+/g, ' ').slice(0, 160); const first = !missionNote(w); setNote('m.w' + pad2(w), v || 'Done.'); if (first) logIt({ slug: 'm.w' + pad2(w), k: 'mission' }); draw(); if (first) celebrate(); },
      mEdit: () => { const old = missionNote(w); $('mnote').innerHTML = `<label class="small" for="mtext"><b>Your note</b></label><input class="inp wide" id="mtext" maxlength="160" value="${esc(old === 'Done.' ? '' : old)}" data-enter="mDone" ${NOFIX}><button type="button" class="btn" data-a="mDone">Save</button>`; },
      mSkip: () => { skip('m' + pad2(w)); location.hash = '#home'; },
    }, sayActs));
    draw();
    return true;
  }

  /* ----- the mock interview ----- */
  const IVG = () => (CF() ? CF().INTERVIEW : { groups: [], questions: [] });
  const ivDone = id => P['iv.' + id] || null;
  const ivPick = (except) => { const qs = IVG().questions.filter(q => q.id !== except), fresh = qs.filter(q => !ivDone(q.id)); const pool = fresh.length ? fresh : qs; return pool[Math.floor(Math.random() * pool.length)]; };
  function viewInterview(id) {
    const I = IVG(); if (!I.questions.length) return false;
    const q = I.questions.find(x => x.id === id);
    if (q) { ivRun(q); return true; }
    const n = I.questions.filter(x => ivDone(x.id)).length;
    paint(`<div data-c="interview"><p class="kick">${n} of ${I.questions.length} questions practised</p><h1>Mock interview</h1></div>
      <section class="ivhero" data-c="interview"><div class="ivx" aria-hidden="true">${CI.interview}</div><div class="grow"><b>Surprise me</b><span>One question you have not practised, picked at random. About four minutes.</span></div><button type="button" class="btn" data-a="ivGo">Start</button></section>
      ${why1(I.why, 'interview')}
      ${I.groups.map(g => { const qs = I.questions.filter(x => x.g === g.id), d = qs.filter(x => ivDone(x.id)).length; return `<section class="card" style="gap:0" data-c="interview"><div class="between" style="padding-bottom:4px"><h2>${esc(g.name)}</h2><span class="kick">${d} of ${qs.length}</span></div><p class="small kick" style="padding-bottom:6px">${esc(g.about)}</p><div class="lst">${qs.map(x => { const st = ivDone(x.id); return `<a href="#interview/${x.id}"><div class="grow"><b>${esc(x.q)}</b><div class="small kick">${x.secs} seconds · ${plural(x.follow.length, 'follow-up')}</div></div>${st ? `<span class="tag ok">${st.k ? `${st.k[0]}/${st.k[1]}` : 'done'}</span>` : ''}</a>`; }).join('')}</div></section>`; }).join('')}`, {
      ivGo: () => { ivSurprise = true; location.hash = '#interview/' + ivPick().id; },
    });
    return true;
  }
  let ivSurprise = false;
  function ivRun(q) {
    const mine = alive + 1, g = IVG().groups.find(x => x.id === q.g) || { name: '' };   // + 1: paint() below starts a new view
    const surprise = ivSurprise, inG = IVG().questions.filter(x => x.g === q.g); ivSurprise = false;
    const fu = q.follow[Math.floor(Math.random() * q.follow.length)], fsecs = 60;
    let phase = 'intro', showText = false, takes = { a: null, f: null }, tick = null, t0 = 0, msg = '', speaking = false;
    const live = () => mine === alive;
    const myLines = (q.lines || []).map(s => noteOf('l.' + s)).filter(Boolean);
    const lessonOf = ([w, i]) => PLAN.dayOf(w, i * 2 + 1);
    const pats = q.pat.map(p => `<a href="#${LESSONS ? 'day' : 'grammar/d'}/${lessonOf(p)}" class="ivpat"><b>${LESSONS ? `Lesson ${lessonOf(p)}` : 'Pattern'}</b>${esc(PLAN.WEEKS[p[0] - 1].patterns[p[1]])}</a>`).join('');
    const helps = () => `<details class="more"><summary>Need a start? Lines to build on</summary><div><div class="frl">${q.frame.map(x => `<span>${esc(x).replace(/_{3,}/g, '<u>&nbsp;</u>')}</span>`).join('')}</div>${myLines.length ? `<p class="small kick" style="margin-top:8px">From your own My lines:</p><div class="withs">${myLines.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}</div></details>`;
    const asker = (on, text) => `<div class="ivask"><div class="ivx${on ? ' talk' : ''}" aria-hidden="true">${CI.interview}</div><div class="bub${text ? '' : ' hid'}">${text ? `<q>${esc(text)}</q>` : '<span>The question is spoken, not shown, as in a real interview.</span>'}</div></div>`;
    const recBlock = (secs, key) => `<div class="vrec">${tring(0, clock(secs), 'left to answer')}
      <button type="button" class="btn rec" data-a="ivStop">${ICON.stop} I'm done</button></div><p class="small kick" style="text-align:center">${A.canRecord ? 'Recording. Look away from the screen and talk.' : 'This browser cannot record: answer aloud anyway, with the timer.'}</p>`;
    function body() {
      if (phase === 'intro') return `<section class="card" data-c="interview"><ol class="stp"><li><span>The interviewer asks a question out loud.</span></li><li><span>You answer within ${q.secs} seconds. You are recorded.</span></li><li><span>Then a follow-up you have not seen. ${fsecs} seconds.</span></li><li><span>Then a model answer and a checklist.</span></li></ol>
          <label class="ck"><input type="checkbox" id="ivtext"${showText ? ' checked' : ''}><span>Show the question as text too (easier)</span></label></section>${helps()}
        ${A.canListen ? '' : '<p class="msg bad">This browser has no voice, so the questions will be shown as text.</p>'}
        <button type="button" class="btn" data-a="ivAsk">I'm ready: ask me</button><p class="small kick">Earphones help: your recording then holds only your voice.</p>`;
      if (phase === 'ask' || phase === 'fask') { const fq = phase === 'fask'; const t = fq ? fu.q : q.q; return `${fq ? '<p class="kick" style="text-align:center">And a follow-up...</p>' : ''}${asker(speaking, showText || !A.canListen ? t : '')}
        <div class="two"><button type="button" class="btn ghost" data-a="ivRepeat">Say it again</button><button type="button" class="btn ghost" data-a="ivShow">${showText ? 'Text shown' : 'Show the text'}</button></div>
        <button type="button" class="btn" data-a="ivAnswer">${ICON.mic} Start my answer</button>${fq ? '' : helps()}`; }
      if (phase === 'ans' || phase === 'fans') return `${asker(false, showText || !A.canListen ? (phase === 'fans' ? fu.q : q.q) : '')}${recBlock(phase === 'fans' ? fsecs : q.secs)}${msg ? `<p class="msg bad">${esc(msg)}</p>` : ''}`;
      if (phase === 'busy') return '<p class="msg">Saving your answer...</p>';
      // review
      const st = ivDone(q.id);
      return `<div class="donehero sm" data-c="interview">${UI.check}<h2>Interview done</h2><p>Now listen to yourself, then to the model.</p></div>
        <section class="card" data-c="interview"><h2>Your answers</h2>
          <div class="ivtk"><div><span class="kick">The question</span><b>${esc(q.q)}</b></div>${takes.a ? `<button type="button" class="round line" data-a="ivPlay" data-k="a" aria-label="Play my answer">${ICON.play}</button><span class="small kick">${Math.round(takes.a.secs)} s</span>` : '<span class="small kick">not recorded</span>'}</div>
          <div class="ivtk"><div><span class="kick">The follow-up</span><b>${esc(fu.q)}</b></div>${takes.f ? `<button type="button" class="round line" data-a="ivPlay" data-k="f" aria-label="Play my follow-up answer">${ICON.play}</button><span class="small kick">${Math.round(takes.f.secs)} s</span>` : '<span class="small kick">not recorded</span>'}</div>
          ${takes.a && takes.f ? `<button type="button" class="btn ghost" data-a="ivBoth">${ICON.play} Play both, one after the other</button>` : ''}</section>
        <section class="card" data-c="interview"><div class="between"><h2>Tick what you did</h2><span class="kick">be honest</span></div>${q.check.map((c, i) => `<label class="ck"><input type="checkbox" data-ivck="${i}"><span>${esc(c)}</span></label>`).join('')}</section>
        <div class="why" data-c="interview"><b>What they want to hear</b>${esc(q.aim)}</div>
        <section class="card ub" data-c="interview"><h3>A model answer</h3><button type="button" class="sayl" data-a="sayT" data-t="${esc(q.model)}">${ICON.play}<span>${esc(q.model)}</span></button>
          <h3 style="margin-top:6px">The follow-up</h3><p class="small"><b>${esc(fu.q)}</b></p><button type="button" class="sayl" data-a="sayT" data-t="${esc(fu.model)}">${ICON.play}<span>${esc(fu.model)}</span></button>
          <p class="small kick">The model is one person's story. Keep its shape and put in your own facts.</p></section>
        <section class="card" data-c="interview"><h2>Build your own</h2><div class="frl">${q.frame.map(x => `<span>${esc(x).replace(/_{3,}/g, '<u>&nbsp;</u>')}</span>`).join('')}</div><p class="small kick">The pattern behind it, if it still trips you:</p><div class="ivpats">${pats}</div></section>
        <button type="button" class="btn good" data-a="ivSave">${st ? 'Save again' : 'Save'} and see the next question</button>
        <div class="two"><a class="btn ghost" href="#interview">All questions</a><button type="button" class="btn ghost" data-a="ivRetry">Try this one again</button></div>`;
    }
    const draw = () => { if (live()) { $('ivb').innerHTML = body(); } };
    async function ask() {
      speaking = true; draw();
      const t = phase === 'fask' ? fu.q : q.q;
      await A.speak(t);
      if (!live()) return; speaking = false; draw();
    }
    async function startAnswer() {
      const f = phase === 'fask', secs = f ? fsecs : q.secs;
      A.stop(); msg = '';
      let recording = false;
      if (A.canRecord) { try { await A.recStart(); recording = true; } catch (e) { msg = e.message; } }
      if (!live()) { if (recording) A.recCancel(); return; }
      phase = f ? 'fans' : 'ans'; t0 = Date.now(); draw();
      clearInterval(tick); tick = setInterval(() => {
        if (!live() || (phase !== 'ans' && phase !== 'fans')) { clearInterval(tick); return; }
        const s = (Date.now() - t0) / 1000, left = Math.max(0, secs - s);
        tringSet(Math.min(1, s / secs), clock(Math.ceil(left)), left <= 10);
        if (left <= 0) ACT.ivStop();
      }, 250);
    }
    paint(`<div data-c="interview"><p class="kick">Mock interview · ${esc(g.name)} · question ${inG.indexOf(q) + 1} of ${inG.length}</p><h1>${surprise ? 'A surprise question' : esc(q.q)}</h1></div><div id="ivb" class="ivb"></div>`, Object.assign({
      ivAsk: () => { const c = $('ivtext'); showText = Boolean(c && c.checked); phase = 'ask'; ask(); },
      ivRepeat: () => ask(),
      ivShow: () => { showText = true; draw(); },
      ivAnswer: () => startAnswer(),
      async ivStop() {
        if (phase !== 'ans' && phase !== 'fans') return;
        clearInterval(tick); const f = phase === 'fans'; phase = 'busy'; draw();
        const tk = A.recording() ? await A.recStop() : null; if (!live()) return;
        if (tk) { takes[f ? 'f' : 'a'] = tk; A.saveTake(`iv.${q.id}.${f ? 'f' : 'a'}`, tk.blob, { secs: Math.round(tk.secs), q: f ? fu.q : q.q }); }
        if (f) { phase = 'review'; draw(); window.scrollTo(0, 0); celebrate(); return; }
        phase = 'fask'; draw(); await sleep(reduced() ? 200 : 900); if (live() && phase === 'fask') ask();
      },
      ivPlay: t => { const k = takes[t.dataset.k]; if (k) A.play(k.blob); },
      ivBoth: async () => { if (await playP(takes.a.blob) && live()) { await sleep(400); if (live()) A.play(takes.f.blob); } },
      ivRetry: () => { A.stopPlay(); takes = { a: null, f: null }; phase = 'ask'; ask(); window.scrollTo(0, 0); },
      ivSave: () => {
        const ticks = view.querySelectorAll('[data-ivck]:checked').length, old = P['iv.' + q.id];
        P['iv.' + q.id] = { s: true, d: (old && old.d) || today(), r: true, v: 0, n: null, t: 4, k: [ticks, q.check.length], c: ((old && old.c) || 0) + 1 };
        saveP(); logIt({ slug: 'iv.' + q.id, k: 'interview', mins: 4, right: ticks, total: q.check.length });
        ivSurprise = true; location.hash = '#interview/' + ivPick(q.id).id;
      },
    }, sayActs));
    draw();
  }

  /* ----- shadowing with a recording: the line plays while you record, then the line and your take play back to back ----- */
  function echoTool(host, sents, light, live, back) {
    let i = 0, state = 'idle', take = null, msg = '';
    const draw = () => {
      if (!live()) return;
      const s = sents[i];
      host.innerHTML = `<section class="card echo${state === 'rec' ? ' on' : ''}" data-c="read"><div class="between"><b>Line by line</b><span class="kick">line ${i + 1} of ${sents.length}</span></div>
          <p class="eline">${esc(s)}</p>
          <div class="eflow"><span class="${state === 'rec' ? 'now' : ''}">${ICON.mic} You speak with the voice</span><span class="${state === 'model' ? 'now' : ''}">${ICON.play} The voice</span><span class="${state === 'mine' ? 'now' : ''}">${ICON.play} You</span></div>
          ${state === 'idle' ? `<button type="button" class="btn" data-a="eGo"${A.canRecord && A.canListen ? '' : ' disabled'}>${ICON.mic} ${take ? 'Again' : 'Play and record'}</button>` : `<button type="button" class="btn ghost" data-a="eStop">${ICON.stop} Stop</button>`}
          ${state === 'idle' && take ? `<div class="two"><button type="button" class="btn ghost" data-a="eBoth">Hear both again</button><button type="button" class="btn ghost" data-a="eNext"${i + 1 < sents.length ? '' : ' disabled'}>Next line</button></div>` : ''}
          <p class="small kick">${esc(msg || (A.canRecord && A.canListen ? 'Speak at the same time as the voice, a word behind it. Earphones help: then only your voice is recorded.' : 'This browser cannot play and record at the same time.'))}</p>
          <div class="two">${i ? '<button type="button" class="btn ghost" data-a="ePrev">Back a line</button>' : '<span></span>'}<button type="button" class="btn ghost" data-a="eDone">Back to the whole text</button></div></section>`;
      light(i);
    };
    const both = async () => {
      state = 'model'; draw(); await A.speak(sents[i]); if (!live() || state !== 'model') return;
      await sleep(350); if (!live() || state !== 'model') return;
      state = 'mine'; draw(); await playP(take.blob); if (!live() || state !== 'mine') return;
      state = 'idle'; draw();
    };
    Object.assign(ACT, {
      async eGo() {
        msg = ''; take = null;
        try { await A.recStart(); } catch (e) { msg = e.message; draw(); return; }
        if (!live()) { A.recCancel(); return; }
        state = 'rec'; draw();
        await A.speak(sents[i]);
        if (!live() || state !== 'rec') return;
        await sleep(900 + sents[i].split(' ').length * 60);            // you are a word or two behind the voice
        if (!live() || state !== 'rec') return;
        take = await A.recStop(); if (!live()) return;
        if (!take) { state = 'idle'; msg = 'Nothing was recorded. Try again.'; draw(); return; }
        await sleep(300); if (live()) both();
      },
      eStop: () => { A.stop(); A.stopPlay(); if (A.recording()) A.recCancel(); state = 'idle'; draw(); },
      eBoth: () => { if (take) both(); },
      eNext: () => { if (i + 1 < sents.length) { i++; take = null; state = 'idle'; draw(); } },
      ePrev: () => { if (i) { i--; take = null; state = 'idle'; draw(); } },
      eDone: () => { A.stop(); A.stopPlay(); if (A.recording()) A.recCancel(); light(-1); back(); },
    });
    draw();
  }

  /* ----- the cards other views show ----- */
  // Progress: the diary, side by side, and the counts of missions and interview questions.
  function confProgress() {
    const C = CF(); if (!C) return '';
    const pts = C.DIARY.points.map(x => ({ x, v: diaryOf(x.id) })), m = C.MISSIONS.filter(x => missionNote(x.week)).length, iv = IVG().questions.filter(x => ivDone(x.id)).length;
    const took = pts.filter(y => y.v).length;
    return `<div class="stepz">
        <a class="step" data-c="diary" href="#diary"><span class="ic">${CI.diary}</span><span class="grow"><b>Voice diary</b><span>${took} of ${pts.length} takes${took > 1 ? ': play them side by side' : ''}</span></span><span class="chev">${UI.chev}</span></a>
        <a class="step" data-c="mission" href="#mission"><span class="ic">${CI.mission}</span><span class="grow"><b>Missions</b><span>${m} of ${C.MISSIONS.length} done in real life, one for each unit</span></span><span class="chev">${UI.chev}</span></a>
        <a class="step" data-c="interview" href="#interview"><span class="ic">${CI.interview}</span><span class="grow"><b>Mock interview</b><span>${iv} of ${IVG().questions.length} questions practised</span></span><span class="chev">${UI.chev}</span></a>
      </div>`;
  }
  // The lines that go into "Send your results to Claude".
  function confResults() {
    const C = CF(); if (!C) return [];
    const out = [];
    const d = C.DIARY.points.map(x => [x, diaryOf(x.id)]).filter(([, v]) => v);
    if (d.length) { out.push('', 'Voice diary (one minute, "Tell me about yourself and your work"):'); d.forEach(([x, v]) => out.push(`- ${x.name} (${v.d}): ${v.secs} s, ${v.wpm || '-'} wpm, ${v.long} pauses of a second or more, understood ${v.u === null || v.u === undefined ? '-' : v.u + '%'}`)); }
    const ms = C.MISSIONS.filter(x => missionNote(x.week));
    if (ms.length) { out.push('', 'Missions done (unit, note):'); ms.forEach(x => out.push(`- ${x.week}: ${missionNote(x.week)}`)); }
    const iv = IVG().questions.filter(x => ivDone(x.id));
    if (iv.length) { out.push('', 'Mock interview (question, checklist ticked, runs):'); iv.forEach(x => { const st = ivDone(x.id); out.push(`- ${x.id}: ${st.k ? st.k.join('/') : '-'}, ${st.c || 1}x`); }); }
    return out;
  }

  /* ---------------- routing ---------------- */
  function route() {
    const p = (location.hash || '#home').slice(1).split('/');
    document.body.dataset.page = p[0] === 'today' ? 'home' : p[0];
    if (p[0] === 's') {
      if (!S) { S = resumable(); if (S) S.at = Date.now(); }
      if (!S) { location.replace('#home'); return; }
      tabs(''); SCREEN[S.screens[S.i]](); window.scrollTo(0, 0); return;
    }
    // Old names still work: #today is Home, #more is Settings.
    const V = { home: viewHome, today: viewHome, path: viewPath, day: () => viewDay(p[1]), read: () => viewRead(p[1], p[2]), words: () => viewWords(p[1], p[2]), progress: viewProgress, talk: () => viewTalk(p[1]), settings: viewSettings, more: viewSettings, play: () => viewPlay(p[1]), grammar: () => viewGrammar(p[1], p[2], p[3]), write: () => viewWrite(p[1]), first: viewFirst, library: viewLibrary, lists: viewLists, practice: viewPractice, book: () => viewBook(p[1]) || viewLibrary(), unit: () => viewUnit(p[1], p[2]) || viewLibrary(), flash: () => location.replace('#words'), find: () => viewFind(p[1]), diary: () => viewDiary(p[1]) || viewPractice(), mission: () => viewMission(p[1]) || viewPath(), interview: () => viewInterview(p[1]) || viewPractice() };
    const TAB = { home: simple() ? 'home' : 'library', today: 'library', first: 'progress', progress: 'progress', practice: 'practice', play: 'practice', settings: '', more: '', diary: 'practice', mission: 'library', interview: 'practice', talk: 'practice' };
    // In the simple course the big lists are not pages of their own: an old link to one of them opens Home.
    if (simple() && !p[1] && ['library', 'grammar', 'path', 'words', 'lists', 'read', 'practice', 'progress'].includes(p[0])) { location.replace('#home'); return; }
    if (!LESSONS && p[0] === 'path') { location.replace('#library'); return; }
    tabs(V[p[0]] ? (p[0] in TAB ? TAB[p[0]] : 'library') : TAB.home);
    (V[p[0]] || viewHome)();
    if (location.hash.slice(1).split('/')[0] !== p[0] || document.body.dataset.mode) { /* redirected, or a game */ } else {
      const sub = Boolean(p[1]), LIB = ['#library', 'Library'], bk = p[0] === 'unit' && bookOf(p[1]);
      const BACK = { path: LIB, lists: LIB, book: LIB, find: LIB, grammar: sub ? (p[1] === 'l' ? ['#lists', 'Lists'] : ['#grammar', 'Grammar']) : LIB, read: sub ? ['#read', 'Read aloud'] : LIB, talk: sub ? ['#talk', 'Talk partner'] : ['#practice', 'Practice'], unit: bk ? ['#book/' + bk.id, bk.name] : LIB, day: LESSONS ? ['#path', 'Lessons'] : LIB, write: LESSONS ? ['#path', 'Lessons'] : LIB, play: sub ? ['#play', 'Games'] : ['#practice', 'Practice'], flash: ['#words', 'Words'], settings: LIB, more: LIB, first: ['#progress', 'Progress'], diary: sub ? ['#diary', 'Voice diary'] : ['#practice', 'Practice'], mission: sub ? ['#mission', 'Missions'] : ['#progress', 'Progress'], interview: sub ? ['#interview', 'Mock interview'] : ['#practice', 'Practice'] }[p[0]];
      if (BACK && simple()) { BACK[0] = '#home'; BACK[1] = 'Home'; }
      if (BACK) view.insertAdjacentHTML('afterbegin', `<a class="back" href="${BACK[0]}">${UI.chev}${esc(BACK[1])}</a>`);
    }
    document.title = `${({ path: 'Lessons · ', day: 'Lesson · ', grammar: 'Grammar · ', write: 'Write · ', first: 'First check · ', read: 'Read aloud · ', words: 'Words · ', progress: 'Progress · ', library: 'Library · ', practice: 'Practice · ', lists: 'Lists · ', book: 'Book · ', unit: 'Unit · ', find: 'Search · ', flash: 'Flashcards · ', talk: 'Talk partner · ', settings: 'Settings · ', more: 'Settings · ', play: 'Games · ', diary: 'Voice diary · ', mission: 'Missions · ', interview: 'Mock interview · ' })[p[0]] || ''}English · Interview Hunt`;
    window.scrollTo(0, 0);
  }
  addEventListener('hashchange', route);
  // Progress changed by sync (another device) or by another tab: reload it, and redraw unless a session is open.
  const reloadSaved = keys => { if (!keys.some(k => ['english.p', 'english.notes', 'english.log', 'english.ans'].includes(k))) return; loadSaved(); addMyWords(); if (document.body.dataset.mode !== 'session' && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '')) route(); };
  addEventListener('eh:changed', e => reloadSaved(e.detail.keys));
  addEventListener('storage', e => { if (e.key) reloadSaved([e.key]); });
  { const saved = store.get('dsa.theme', null); if (saved) document.documentElement.setAttribute('data-theme', saved); }   // one theme for the whole site; the key name is historical

  // Week files are loaded here, not by script tags, so a new week needs no change to index.html.
  const loadWeek = n => new Promise((res, rej) => { const s = document.createElement('script'); s.src = `js/weeks/w${String(n).padStart(2, '0')}.js`; s.onload = res; s.onerror = () => rej(new Error(`week ${n}`)); document.head.appendChild(s); });
  (EN.LISTS || []).forEach(l => { if (l.quiz) EN.listRows(l).forEach((r, i) => { const it = EN.listItem(l, r); it.id = `ls.${l.id}.${i + 1}`; it.src = 'list'; EN.INDEX[it.id] = it; }); });
  TOPICS().forEach(t => EN.addItems(`gr.${t.id}.`, t.practice, 'grammar'));
  BOOKS().forEach(b => bUnits(b).forEach(u => EN.addItems(`bk.${u.id}.`, u.practice, 'book')));
  if (EN.DIAG) { const G = EN.DIAG; EN.addItems('g0.e', G.errors, 'diag'); EN.addItems('g0.w', G.words, 'diag'); EN.addItems('g0.s', G.sounds, 'diag'); EN.addItems('g0.t', G.stress, 'diag'); }
  // The words: the copy on this device first, then the database. New ones are drawn at once, but never under a session, a form
  // or a sentence being typed (they are there on the next page).
  const loadWords = () => EN.vocab.refresh().then(changed => {
    if (changed) addMyWords();
    const page = document.body.dataset.page, busy = document.body.dataset.mode || VW.form || VW.pen || VW.rev || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '');
    if ((changed || EN.vocab.error) && !busy && ['words', 'library', 'home', 'today', 'progress'].includes(page) && (changed || !VOC().length)) { const y = scrollY; route(); scrollTo(0, y); }
  });
  Promise.all(PLAN.WEEKS.filter(w => w.ready).map(w => loadWeek(w.n)).concat(EN.vocab.open())).then(() => { addMyWords(); route(); loadWords(); }, () => { view.innerHTML = '<p class="msg bad">The course could not be loaded. Check your connection and reload the page.</p>'; });
})();
