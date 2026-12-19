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
    today: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), path: svg('<path d="M5 19c4 0 2-14 7-14s3 14 7 14"/>'),
    words: svg('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 10h8M8 14h5"/>'),
    grammar: svg('<path d="M4 7h7v7H4zM13 10h7v7h-7z"/><path d="M11 10.5h2"/>'), write: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>'), progress: svg('<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>'),
  };

  /* ---------------- painting and actions ---------------- */
  // A view paints itself and names its actions; a button with data-a="name" runs ACT.name (or the running item's).
  let ACT = {}, RUN = null, alive = 0;
  function leave() { alive++; A.stop(); A.stopPlay(); if (A.recording()) A.recCancel(); A.mirrorOff(); RUN = null; }
  function paint(html, acts, mode) { leave(); document.body.dataset.mode = mode || ''; view.innerHTML = html; ACT = acts || {}; }
  const find = name => ACT[name] || (RUN && RUN.act[name]);
  document.addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (!t || t.disabled) return; const f = find(t.dataset.a); if (f) { e.preventDefault(); f(t, e); } });
  document.addEventListener('keydown', e => { if (e.key !== 'Enter' || e.shiftKey) return; const t = e.target.closest('[data-enter]'); if (!t) return; const f = find(t.dataset.enter); if (f) { e.preventDefault(); f(t, e); } });
  const copy = async (text, btn, done) => {
    try { await navigator.clipboard.writeText(text); btn.textContent = done; }
    catch (e) { const ta = btn.parentElement.querySelector('textarea'); if (ta) { ta.focus(); ta.select(); } btn.textContent = 'Select all, then copy'; }
  };

  /* ---------------- one exercise item after another ---------------- */
  const NOFIX = 'autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"';   // the keyboard must not correct the learner's English
  const TYPED = ['fill', 'dictate', 'fix', 'order', 'place', 'match'];
  // o: { label, src, again (wrong ones once more at the end), bare, endLabel, onItem(it, ok), onFlag(it), onEnd({ right, total }) }
  function Runner(host, items, o) {
    let queue = items.slice(), i = 0, round = 1, right = 0, st = null;
    const redo = [], mine = alive;
    const qHtml = q => esc(q).replace('___', '<span class="gapline"></span>');
    const mark = k => (!st.done ? '' : k === st.it.answer ? ' right' : k === st.a ? ' wrong' : '');
    const dis = () => (st.done ? ' disabled' : '');
    const selfBtns = () => `<div class="two"><button type="button" class="btn ghost" data-a="self" data-ok="0">Not yet</button><button type="button" class="btn" data-a="self" data-ok="1">${st.it.t === 'say' ? 'It was clear' : 'I had it'}</button></div>`;
    function body() {
      const x = st.it;
      switch (x.t) {
        case 'choose':
          return `<div class="q">${qHtml(x.q)}</div><div class="opts${x.options.every(s => s.length <= 9) ? ' side' : ''}">${x.options.map((s, k) => `<button type="button" class="opt${mark(k)}" data-a="opt" data-i="${k}"${dis()}>${esc(s)}</button>`).join('')}</div>`;
        case 'hear':
          return `<h2>Which word do you hear?</h2><div class="rowx"><button type="button" class="round big" data-a="hear" aria-label="Play the word again">${ICON.play}</button><div class="opts side grow">${x.options.map((s, k) => `<button type="button" class="opt${mark(k)}" data-a="opt" data-i="${k}"${dis()}>${esc(s)}</button>`).join('')}</div></div>`;
        case 'stress':
          return `<h2>Tap the strong part of the word</h2><div class="rowx"><button type="button" class="round line" data-a="hear" aria-label="Hear the word">${ICON.play}</button><div class="opts side grow">${x.syl.map((s, k) => `<button type="button" class="pick${mark(k)}" data-a="opt" data-i="${k}"${dis()}>${esc(s)}</button>`).join('')}</div></div>`;
        case 'fill': {
          const [a, b] = x.q.split('___');
          return `<h2>Type the missing word</h2><div class="q">${esc(a)}<input class="inp" id="ans" size="8" data-enter="check" aria-label="The missing word" value="${esc(st.a || '')}" ${NOFIX}${dis()}>${esc(b)}</div>`;
        }
        case 'dictate':
          return `<h2>Type what you hear</h2><div class="rowx"><button type="button" class="round big" data-a="hear" aria-label="Play the sentence">${ICON.play}</button><button type="button" class="btn ghost" data-a="hearSlow">Slower</button></div><input class="inp wide" id="ans" data-enter="check" aria-label="The sentence you hear" placeholder="Type the sentence" value="${esc(st.a || '')}" ${NOFIX}${dis()}>`;
        case 'fix':
          return `<h2>Fix this sentence</h2><div class="wrongbox">${esc(x.wrong)}</div><textarea class="inp wide" id="ans" rows="2" data-enter="check" aria-label="Your corrected sentence" ${NOFIX}${dis()}>${esc(st.a == null ? x.wrong : st.a)}</textarea>`;
        case 'order': {
          const used = new Set(st.built);
          return `<h2>Put the words in order</h2><div class="built" aria-label="Your sentence">${st.built.map((k, at) => `<button type="button" class="tile" data-a="untile" data-i="${at}"${dis()}>${esc(at === 0 ? EN.cap(x.tiles[k]) : x.tiles[k])}</button>`).join('')}${st.built.length === x.tiles.length ? `<b>${esc(x.end || '.')}</b>` : ''}</div>
            <div class="pool">${st.order.filter(k => !used.has(k)).map(k => `<button type="button" class="tile" data-a="tile" data-i="${k}">${esc(x.tiles[k])}</button>`).join('')}</div>`;
        }
        case 'place': {
          const gapBtn = (k, label) => `<button type="button" class="gap" data-a="gap" data-i="${k}" aria-pressed="${st.gap === k}" aria-label="${esc(label)}"${dis()}>${st.gap === k && st.word ? esc(st.word) : '+'}</button>`;
          const cells = x.words.map((w, k) => `${gapBtn(k, `Place before ${w}`)}<b>${esc(w)}</b>`).join('') + gapBtn(x.words.length, 'Place at the end');
          const ask = st.gap !== null && x.options && !st.done ? `<h2>Which word goes there?</h2><div class="opts side">${x.options.map((s, k) => `<button type="button" class="pick" data-a="gword" data-i="${k}" aria-pressed="${st.word === s}">${esc(s)}</button>`).join('')}</div>` : '';
          return `<h2>One word is missing. Tap the place where it goes.</h2><div class="sentence">${cells}</div>${ask}`;
        }
        case 'match': {
          const used = new Set(st.pairs.filter(v => v !== null));
          return `<h2>Tap the words that go together</h2><div class="opts">${x.left.map((l, k) => `<div class="rowx"><b class="grow">${esc(l)}</b>${st.pairs[k] === null ? '<span class="kick">...</span>' : `<button type="button" class="tile" data-a="unpair" data-i="${k}"${dis()}>${esc(x.right[st.pairs[k]])}</button>`}</div>`).join('')}</div>
            <div class="pool">${st.order.filter(k => !used.has(k)).map(k => `<button type="button" class="tile" data-a="pair" data-i="${k}">${esc(x.right[k])}</button>`).join('')}</div>`;
        }
        case 'say':
          return `<h2>Say it aloud</h2><div class="q">${esc(x.text)}</div>
            <div class="rowx"><button type="button" class="round line" data-a="hear" aria-label="Hear it">${ICON.play}</button>${A.canRecord ? `<button type="button" class="round${st.rec ? ' rec' : ''}" data-a="rec" aria-label="${st.rec ? 'Stop recording' : 'Record yourself'}">${st.rec ? ICON.stop : ICON.mic}</button>` : ''}<span class="small grow">${esc(st.msg || (st.rec ? 'Recording. Tap to stop.' : 'Listen, then record yourself and compare.'))}</span></div>
            ${st.take ? '<button type="button" class="btn ghost" data-a="playback">Play my recording</button>' : ''}${st.heard !== null ? `<p class="small">The machine heard: <b>${esc(st.heard || 'nothing clear')}</b></p>` : ''}${st.done ? '' : selfBtns()}`;
        case 'recall':
          return `<h2>You said this in a talk. Say it the right way, aloud.</h2><div class="wrongbox">${esc(x.said)}</div>${st.shown ? `<div class="fb good"><span class="ans">${esc(x.better)}</span><span class="small">Kind of mistake: ${esc(x.kind)}</span></div>${st.done ? '' : selfBtns()}` : '<button type="button" class="btn ghost" data-a="reveal">Show the better way</button>'}`;
        default: return '';
      }
    }
    function feedback() {
      const x = st.it, ok = st.ok, own = x.t === 'say' || x.t === 'recall', why = x.why || (ok ? x.yes : x.no) || '';
      const showAns = !own && (!ok || ['fix', 'order', 'dictate', 'place'].includes(x.t));
      const last = i + 1 >= queue.length && !(round === 1 && o.again && redo.length);
      return `<div class="fb ${ok ? 'good' : 'bad'}" aria-live="polite"><b class="v">${ok ? 'Right' : own ? 'Not yet. It comes back tomorrow.' : 'Not quite'}</b>${showAns ? `<span class="ans">${esc(EN.answerText(x))}</span>` : ''}${why ? `<span class="small">${esc(why)}</span>` : ''}</div>
        ${!ok && !own && o.onFlag && !st.flagged ? '<button type="button" class="link" data-a="flag">I think my answer is right</button>' : ''}${st.flagged ? '<p class="msg">Saved. This one will not count against you, and it will be looked at.</p>' : ''}
        <button type="button" class="btn" data-a="next" id="nextBtn">${esc(last ? o.endLabel || 'Continue' : 'Next')}</button>`;
    }
    function draw() {
      if (mine !== alive) return;
      const label = o.bare ? o.label : round === 1 ? `${o.label} ${i + 1} of ${queue.length}` : `Once more: ${i + 1} of ${queue.length}`;
      host.innerHTML = `<p class="kick">${esc(label)}</p><section class="card">${body()}</section>${st.done ? feedback() : TYPED.includes(st.it.t) ? '<button type="button" class="btn" data-a="check">Check</button>' : ''}`;
    }
    const sayIt = slow => { const x = st.it; A.speak(x.t === 'stress' ? x.w : x.t === 'say' ? x.text : x.t === 'recall' ? x.better : x.say, { slow, model: x.t === 'hear' || x.t === 'stress' || x.src === 'sound' }); };
    function show() {
      const x = queue[i];
      st = { it: x, done: false, ok: null, a: null, built: [], gap: null, word: null, pairs: [], order: null, shown: false, flagged: false, heard: null, take: null, rec: false, msg: '' };
      if (x.t === 'order') st.order = EN.shuffle(x.tiles, x.id);
      if (x.t === 'match') { st.order = EN.shuffle(x.right, x.id); st.pairs = x.left.map(() => null); }
      draw();
      if (x.t === 'hear' || x.t === 'dictate') sayIt(false);
      const a = $('ans'); if (a && !phone) { a.focus(); if (a.setSelectionRange) a.setSelectionRange(a.value.length, a.value.length); }
    }
    function verdict(ok, a) {
      st.done = true; st.ok = ok; st.a = a;
      if (round === 1) { if (ok) right++; else redo.push(st.it); answered(st.it, ok, o.src); if (o.onItem) o.onItem(st.it, ok); }
      draw();
      const n = $('nextBtn'); if (n) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' }); }
    }
    const act = {
      opt: t => verdict(EN.check(st.it, Number(t.dataset.i)), Number(t.dataset.i)),
      check() {
        const x = st.it;
        if (x.t === 'order') { if (st.built.length < x.tiles.length) return; const a = st.built.map(k => x.tiles[k]); verdict(EN.check(x, a), a); return; }
        if (x.t === 'place') { if (st.gap === null || !st.word) return; const a = { gap: st.gap, word: st.word }; verdict(EN.check(x, a), a); return; }
        if (x.t === 'match') { if (st.pairs.includes(null)) return; verdict(EN.check(x, st.pairs), st.pairs.slice()); return; }
        const v = $('ans').value.trim(); if (!v) return;
        verdict(EN.check(x, v), v);
      },
      tile: t => { st.built.push(Number(t.dataset.i)); draw(); },
      untile: t => { st.built.splice(Number(t.dataset.i), 1); draw(); },
      gap: t => { st.gap = Number(t.dataset.i); st.word = st.it.options ? null : st.it.word; draw(); },
      gword: t => { st.word = st.it.options[Number(t.dataset.i)]; draw(); },
      pair: t => { const k = st.pairs.indexOf(null); if (k >= 0) { st.pairs[k] = Number(t.dataset.i); draw(); } },
      unpair: t => { st.pairs[Number(t.dataset.i)] = null; draw(); },
      hear: () => sayIt(false), hearSlow: () => sayIt(true),
      reveal: () => { st.shown = true; draw(); A.speak(st.it.better); },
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
        if (round === 1 && o.again && redo.length) { queue = redo.slice(); i = 0; round = 2; show(); return; }
        o.onEnd({ right, total: items.length });
      },
    };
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
        mode === 'ready' ? `<div class="two"><button type="button" class="btn ghost" data-a="rHear">${busy === 'hear' ? 'Stop' : 'Hear it first'}</button><button type="button" class="btn ghost" data-a="rShadow">${busy === 'shadow' ? 'Stop' : 'Shadow line by line'}</button></div>
          <button type="button" class="btn" data-a="rRec"${A.canRecord ? '' : ' disabled'}>${ICON.mic} Record · about ${secs} seconds</button>
          <p class="small kick">${A.canRecord ? 'Aim for 120 to 150 words a minute. That is slower than it feels.' : 'This browser cannot record. Read it aloud anyway, twice.'}</p>`
        : mode === 'rec' ? `<button type="button" class="btn rec" data-a="rStop">${ICON.stop} Stop · <span id="rt">0:00</span></button><p class="small kick">Read to the end, then tap Stop.</p>`
        : mode === 'busy' ? '<p class="msg">Measuring your reading...</p>'
        : `${result()}<div class="two"><button type="button" class="btn ghost" data-a="rPlay">Play my recording</button><button type="button" class="btn ghost" data-a="rAgain">Try again</button></div>`
      ) + (msg ? `<p class="msg bad" id="rmsg">${esc(msg)}</p>` : '<p class="msg" id="rmsg" aria-live="polite"></p>');
    }
    const lite = r => ({ u: r.u === undefined ? null : r.u, ok: r.ok || 0, of: r.of || 0, wpm: r.wpm || null, p: r.pauses, kept: r.kept === undefined ? null : r.kept, marks: r.marks, secs: Math.round(r.secs || 0), m: (r.missed || []).map(x => x.w.toLowerCase()).slice(0, 12) });
    async function listen(kind) {
      if (busy) { A.stop(); busy = ''; light(-1); draw(); return; }
      busy = kind; draw();
      await A.speakAll(sents, {
        onEach: (i, who) => { if (!live()) return; light(i); const m = $('rmsg'); if (m) m.textContent = who === 'you' ? 'Your turn: say the same sentence.' : ''; },
        gap: kind === 'shadow' ? i => sents[i].split(' ').length / 2.2 * 1250 + 500 : null,
      });
      if (!live()) return;
      busy = ''; light(-1); draw();
    }
    Object.assign(ACT, {
      rHear: () => listen('hear'), rShadow: () => listen('shadow'),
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
  const SEG = { warm: 0, story: 1, pattern: 2, drills: 2, words: 3, sound: 4, read: 4, write: 5, speak: 5, done: 5, ctest: 2, cwrite: 5, dtest: 2, dread: 4 };
  // Session kinds: full (a day), short, review (reviews and reading only), check (the day-7 checkpoint), diag (the first check).
  const KINDS = {
    full: ['warm', 'story', 'pattern', 'drills', 'words', 'sound', 'read', 'write', 'speak', 'done'],
    short: ['warm', 'read', 'speak', 'done'], review: ['warm', 'read', 'done'],
    check: ['ctest', 'read', 'cwrite', 'done'], diag: ['dtest', 'dread', 'done'],
  };
  const SCREEN = {};
  const saveCur = () => { try { localStorage.setItem(CUR, JSON.stringify(S)); } catch (e) { /* not kept */ } };
  const resumable = () => { const c = store.get(CUR, null); return c && c.date === today() && EN.day(c.day) && Array.isArray(c.screens) && c.screens[c.i] && c.screens[c.i] !== 'done' ? c : null; };
  const warmNow = () => EN.warmup(P, today(), id => Boolean(getItem(id))).map(x => x.id);
  function sbar(label) {
    const seg = SEG[S.screens[S.i]];
    return `<div class="sbar"><a class="x" href="#today" aria-label="Close the session">${ICON.x}</a><div class="segs" role="img" aria-label="Step ${seg + 1} of 6">${[0, 1, 2, 3, 4, 5].map(k => `<i class="${k < seg ? 'done' : k === seg ? 'now' : ''}"></i>`).join('')}</div><span class="kick">${esc(label)}</span></div>`;
  }
  function startSession(n, kind, week) {
    const warm = warmNow();
    const screens = KINDS[kind].filter(s => (s !== 'warm' || warm.length) && (s !== 'write' || EN.day(n).write));
    S = { day: n, kind, week: week || null, screens, i: 0, at: Date.now(), spent: 0, date: today(), warm, right: 0, total: 0, missed: 0, ra: null, dg: {} };
    saveCur();
    if (location.hash === '#s') route(); else location.hash = '#s';
  }
  // Time counts only while a step is open, and at most 10 minutes for one step, so a long break is not counted.
  function go(k) { S.spent = (S.spent || 0) + Math.min(600000, Math.max(0, Date.now() - (S.at || Date.now()))); S.at = Date.now(); S.i = k; saveCur(); SCREEN[S.screens[k]](); window.scrollTo(0, 0); }
  const next = () => go(S.i + 1);

  SCREEN.warm = () => {
    const items = S.warm.map(getItem).filter(Boolean);
    if (!items.length) { next(); return; }
    paint(`${sbar('Warm-up')}<div><p class="kick">Words and missed items from earlier days</p><h1>Warm-up</h1></div><div id="run"></div>`, {}, 'session');
    const result = (it, ok) => { if (it.src === 'word') EN.wordResult(P, it.id.split('.')[1], ok, today()); else EN.bankResult(P, it.id, ok, today()); saveP(); };
    RUN = Runner($('run'), items, { label: 'Review', src: 'warm', onItem: result, onFlag: it => { if (it.src !== 'word') { EN.bankDrop(P, it.id); saveP(); } }, onEnd: next });
  };

  SCREEN.story = () => {
    const day = EN.day(S.day), s = day.story, text = EN.parseStory(s), sents = text.sentences.map(x => x.plain), mine = alive + 1;
    let slow = false, playing = false;
    const picked = s.questions.map(() => null);
    const light = i => view.querySelectorAll('#para .w').forEach(n => { const k = Number(n.dataset.s); n.classList.toggle('cur', k === i); n.classList.toggle('later', i >= 0 && k > i); });
    const qBlock = k => {
      const q = s.questions[k], a = picked[k];
      return `<div class="between"><h2>${esc(q.q)}</h2><span class="kick">${k + 1} of ${s.questions.length}</span></div><div class="opts">${q.options.map((o, j) => `<button type="button" class="opt${a === null ? '' : j === q.answer ? ' right' : j === a ? ' wrong' : ''}" data-a="sq" data-q="${k}" data-i="${j}"${a === null ? '' : ' disabled'}>${esc(o)}</button>`).join('')}</div>${a === null ? '' : `<p class="small" aria-live="polite">${esc(q.why)}</p>`}`;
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
      sq: t => { const k = Number(t.dataset.q), j = Number(t.dataset.i); if (picked[k] !== null) return; picked[k] = j; answered(s.questions[k], j === s.questions[k].answer, 'story'); $('q' + k).innerHTML = qBlock(k); },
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
    paint(`${sbar('Pattern')}
      <div><p class="kick">From the story: ${esc(p.from)}</p><h1>${esc(p.name)}</h1></div>
      <section class="card fix2"><span class="tg" style="color:var(--bad)">Many say</span><span class="strike">${esc(p.wrong)}</span><span class="tg" style="color:var(--good)">Say</span><b>${esc(p.right)}</b></section>
      <section class="card" id="anim"></section>
      <section class="card ring" id="pred">${pred()}</section>
      <section class="card"><h2>The pattern</h2><ol class="points">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ol></section>
      <button type="button" class="btn" data-a="next">Practise it · ${p.drills.length} drills</button>`, {
      next,
      guess: t => { if (guess !== null) return; guess = Number(t.dataset.i); answered(pr, guess === pr.answer, 'predict'); $('pred').innerHTML = pred(); fr.show(pr.show); },
    }, 'session');
    fr = EN.anim.frames($('anim'), p.anim);
  };

  SCREEN.drills = () => {
    const day = EN.day(S.day);
    S.right = 0; S.total = 0; S.missed = 0;
    paint(`${sbar('Drills')}<div id="run"></div><p class="small kick">A wrong answer comes back in tomorrow's warm-up, until you get it right three times.</p>`, {}, 'session');
    RUN = Runner($('run'), day.pattern.drills, {
      label: 'Drill', src: 'drill', again: true,
      onItem: (it, ok) => { S.total++; if (ok) S.right++; else { S.missed++; EN.bankAdd(P, it.id, today()); saveP(); } saveCur(); },
      onFlag: it => { EN.bankDrop(P, it.id); saveP(); S.missed = Math.max(0, S.missed - 1); saveCur(); },
      onEnd: next,
    });
  };

  const NTH = ['first', 'second', 'third', 'fourth', 'fifth'];
  const wordHtml = w => `<section class="card wd">
      <div class="rowx"><div class="grow"><h1>${esc(w.w)}</h1><span class="kick">${esc(w.pos)}</span></div><button type="button" class="round" data-a="hearWord" data-w="${esc(w.id)}" aria-label="Hear the word">${ICON.play}</button></div>
      <div class="rowx"><span data-beats="${esc(w.id)}"></span><span class="kick">strong on the ${NTH[w.stress]} part</span></div>
      <p>${esc(w.means)}</p>
      <div class="rowx"><div class="exbox grow">${esc(w.ex[0])}</div><button type="button" class="round line" data-a="hearEx" data-w="${esc(w.id)}" aria-label="Hear the example">${ICON.play}</button></div>
      <div><span class="kick">Goes with</span><div class="withs">${w.with.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>
      <div class="trap"><b class="small">Watch out</b><span class="strike">${esc(w.trap.wrong)}</span><b>${esc(w.trap.right)}</b><span class="small">${esc(w.trap.note)}</span></div>
    </section>`;
  const BEATS = {};
  const wordActs = {
    hearWord: t => { const w = EN.word(t.dataset.w); A.speak(w.w, { model: true }); if (BEATS[w.id]) BEATS[w.id].pulse(); },
    hearEx: t => A.speak(EN.word(t.dataset.w).ex[0]),
  };
  const drawBeats = () => view.querySelectorAll('[data-beats]').forEach(n => { const w = EN.word(n.dataset.beats); BEATS[w.id] = EN.anim.beats(n, w.syl, w.stress); });
  SCREEN.words = () => wordCard(0);
  function wordCard(k) {
    const day = EN.day(S.day), w = day.words[k], more = k + 1 < day.words.length;
    paint(`${sbar(`Word ${k + 1} of ${day.words.length}`)}<p class="kick">From the story. You know the word; now own how it is said and used.</p>${wordHtml(w)}<div id="run"></div>`, Object.assign({}, wordActs), 'session');
    drawBeats();
    RUN = Runner($('run'), [w.quiz], { label: 'Quick check', src: 'word', bare: true, endLabel: more ? 'Next word' : 'Continue', onEnd: () => (more ? wordCard(k + 1) : next()) });
    window.scrollTo(0, 0);
  }

  SCREEN.sound = () => {
    const day = EN.day(S.day), so = day.sound, def = so.def;
    const practise = () => { RUN = Runner($('run'), so.pairs.concat(so.say || []), {
      label: 'Sound', src: 'sound', endLabel: 'Now read the story aloud',
      onItem: (it, ok) => { if (!ok) { EN.bankAdd(P, it.id, today()); saveP(); } },
      onEnd: next,
    }); };
    if (def.kind === 'stress') {
      const bt = {};
      paint(`${sbar('Sound')}
        <div><p class="kick">Today's sound</p><h1>${esc(def.lead)}</h1></div>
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
      <div><p class="kick">Today's sound</p><h1>${esc(def.lead)}</h1></div>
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
    paint(`${sbar('Read aloud')}<div><h1>${S.kind === 'check' ? `Read day ${day.n} again` : 'Read the story aloud'}</h1><p class="kick">${S.kind === 'check' ? 'The first paragraph of the week. It should feel easier now. ' : ''}Pause at each <b style="color:var(--p2)">|</b> mark. Say the <b style="color:var(--ink)">bold</b> words stronger.</p></div><div id="tool"></div><button type="button" class="btn ghost" data-a="next" id="readNext">Skip the recording today</button>`, { next }, 'session');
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
          <p class="small kick">${res.ok ? 'The shape is right. A machine cannot judge every word, so compare yours with the model answer below.' : 'Change the lines marked "Not yet", then check again.'}</p>` : '<p class="small kick">Your text is saved as you type. It goes into "Copy my results", so that it can be read and corrected.</p>'}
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
    paint(`${sbar(label)}<div><p class="kick">${esc(kick)}</p><h1>${esc(task.title)}</h1></div><div id="wtool"></div><button type="button" class="btn ghost" data-a="next" id="wNext">Skip the writing today</button>`, { next }, 'session');
    writeTool($('wtool'), task, unit, { onCheck: r => { const b = $('wNext'); if (!b) return; b.className = r.ok ? 'btn' : 'btn ghost'; b.textContent = r.ok ? 'Continue' : 'Continue anyway'; } });
  };
  SCREEN.write = () => { const day = EN.day(S.day); writeScreen('Write', 'Write it first. Then you will say it.', day.write, 't.' + day.id); };
  SCREEN.cwrite = () => writeScreen('Write', 'One longer piece for the week', EN.WEEKS[S.week].check.piece, 't.c' + String(S.week).padStart(2, '0'));

  /* ---------------- the checkpoint (day 7) and the first check ---------------- */
  const wrongInTest = it => { if (it.src === 'word') { EN.wordResult(P, it.id.split('.')[1], false, today()); } else EN.bankAdd(P, it.id, today()); saveP(); };
  SCREEN.ctest = () => {
    const W = EN.WEEKS[S.week];
    S.right = 0; S.total = 0;
    paint(`${sbar('Test')}<div><p class="kick">${esc(W.check.title)}</p><h1>The whole week, mixed</h1></div><div id="run"></div><p class="small kick">Nothing here is new. A wrong answer goes to your mistake bank.</p>`, {}, 'session');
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
    paint(`${sbar('First check')}<div><p class="kick">Answer fast. Do not look anything up: a wrong answer here is useful.</p><h1>The first check</h1></div><div id="run"></div>`, {}, 'session');
    RUN = Runner($('run'), dgItems(), { label: 'Question', src: 'diag', onItem: (it, ok) => { S.dg[it.id] = ok; saveCur(); }, onEnd: next });
  };
  SCREEN.dread = () => {
    paint(`${sbar('Read aloud')}<div><h1>Read this aloud, once</h1><p class="kick">No practice first. This is your "before" recording.</p></div><div id="tool"></div><button type="button" class="btn ghost" data-a="next" id="readNext">Skip the recording</button>`, { next }, 'session');
    readTool($('tool'), DG().story, 'g0.read', { unit: 'g.base', onTake: r => { S.ra = r; saveCur(); const b = $('readNext'); if (b) { b.className = 'btn'; b.textContent = 'See my result'; } } });
  };
  // The saved result of the first check: note g.base, as JSON.
  const diagOf = () => { try { return JSON.parse(noteOf('g.base') || 'null'); } catch (e) { return null; } };
  const diagWatch = () => new Set(((diagOf() || {}).miss || []).map(id => { const it = getItem(id); return it && it.p ? it.p.join('-') : ''; }).filter(Boolean));
  function diagHtml(g) {
    const miss = (g.miss || []).map(getItem).filter(Boolean), pats = miss.filter(it => it.p), snd = [...new Set(miss.filter(it => it.name).map(it => it.name))];
    const tile = (a, label) => `<div class="tl"><b>${a[0]} of ${a[1]}</b><span>${label}</span></div>`;
    return `<div class="tiles c2">${tile(g.e, 'sentence patterns right')}${tile(g.w, 'work words right')}${tile(g.s, 'sounds heard right')}${tile(g.t, 'strong parts found')}</div>
      ${pats.length ? `<section class="card" style="gap:0"><h2>Patterns to watch</h2><div class="lst">${pats.map(it => { const w = PLAN.WEEKS[it.p[0] - 1]; return `<div><div class="grow"><b>${esc(it.options[it.answer])}</b><div class="small kick">Week ${w.n} · ${esc(w.patterns[it.p[1]])}</div></div></div>`; }).join('')}</div><p class="small kick" style="padding-top:8px">These are marked "watch" on the Grammar page. The course teaches each of them in its week.</p></section>` : '<p class="msg good">You missed no sentence pattern. The course will still make them come out right when you speak, which is harder.</p>'}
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
      <section class="card">${sp.frames ? `<div class="between"><b>Fill in your own facts</b><span class="kick">saved to My lines</span></div>${frames()}` : asks()}</section>
      <section class="rowx" id="recrow">${recRow()}</section>
      <section class="card" style="gap:0"><span class="kick">Listen to your recording, then tick what you did</span>${sp.checklist.map(c => `<label class="ck"><input type="checkbox"><span>${esc(c)}</span></label>`).join('')}</section>
      <details class="more"><summary>Hear a model answer</summary><div class="rowx"><button type="button" class="round line" data-a="model" aria-label="Hear the model answer">${ICON.play}</button><span class="grow">${esc(sp.model)}</span></div></details>
      <button type="button" class="btn good" data-a="next">${S.kind === 'full' ? `Finish day ${day.n}` : 'Finish'}</button>`, {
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
    if (!S.closed) {
      if (S.kind === 'full') {
        EN.finishDay(P, day, today(), Object.assign({ t: mins, k: [S.right, S.total] }, S.ra ? { ra: S.ra } : {})); saveP();
        logIt({ slug: EN.dayKey(day.n), k: 'day', mins });
      } else if (S.kind === 'check') {
        P[EN.checkKey(S.week)] = { s: true, d: today(), r: true, v: 0, n: null, t: mins, k: [S.right, S.total] }; saveP();
        logIt({ slug: EN.checkKey(S.week), k: 'check', mins, right: S.right, total: S.total });
      } else if (S.kind === 'diag') {
        const part = list => [list.filter(it => S.dg[it.id]).length, list.length];
        setNote('g.base', JSON.stringify({ d: today(), e: part(DG().errors), w: part(DG().words), s: part(DG().sounds), t: part(DG().stress), miss: dgItems().filter(it => !S.dg[it.id]).map(it => it.id), ra: S.ra }));
        logIt({ slug: 'g.base', k: 'diag', mins });
      } else logIt({ slug: EN.dayKey(day.n), k: S.kind, mins });
      S.closed = true; saveCur();
    }
    const ra = S.ra, nextDay = EN.day(day.n + 1), waiting = EN.counts(P, today()).bank;
    const full = S.kind === 'full', isCheck = S.kind === 'check', isDiag = S.kind === 'diag';
    const head = full ? [`Week ${day.week} · day ${day.n} of ${EN.TOTAL_DAYS}`, `Day ${day.n} is done.`] : isCheck ? [EN.WEEKS[S.week].check.title, `Week ${S.week} is done.`] : isDiag ? ['The first check', 'Your starting point'] : [S.kind === 'short' ? 'Short day' : 'Reviews', 'Done for today.'];
    paint(`<div style="padding-top:18px"><p class="kick">${esc(head[0])}</p><h1>${esc(head[1])}</h1></div>
      ${isDiag ? diagHtml(diagOf() || { e: [0, 0], w: [0, 0], s: [0, 0], t: [0, 0], miss: [] }) : ''}
      <div class="tiles c2">
        ${isCheck ? `<div class="tl"><b>${S.right} of ${S.total}</b><span>right in the week's test</span></div>` : ''}
        ${full ? `<div class="tl"><b>${S.right} of ${S.total}</b><span>drills right the first time</span></div><div class="tl"><b>${waiting}</b><span>in your mistake bank; ${waiting === 1 ? 'it returns' : 'they return'} in the warm-up</span></div>` : ''}
        ${ra && ra.wpm ? `<div class="tl"><b>${ra.u === null ? '-' : ra.u + '%'}</b><span>of your reading understood by a machine</span></div><div class="tl"><b>${ra.wpm}</b><span>words a minute</span></div>` : ''}
        ${full ? `<div class="tl"><b>${day.words.length}</b><span>new words; they come back tomorrow</span></div>` : ''}<div class="tl"><b>${mins} min</b><span>today</span></div>
      </div>
      ${full ? `<section class="card"><h2>Before tomorrow</h2><p>${esc(day.n === 1 ? 'Say your introduction once to a mirror tonight, without reading.' : 'Say today\'s paragraph once more tonight, from memory if you can.')}</p><p class="small kick">${nextDay ? `Day ${day.n + 1} opens whenever you are ready. One new day a day is best: sleep is when it sticks.` : `Day ${day.n + 1} is being written. Until then: reviews, reading aloud and the talk partner.`}</p></section>` : ''}
      ${isCheck ? `<section class="card"><h2>This week's mission</h2><p>${esc(EN.WEEKS[S.week].check.mission)}</p></section>
        <section class="card"><h2>The week's talk</h2><p class="small">Ten minutes with ChatGPT or Claude on this week's situation. The report it writes feeds your mistake bank.</p><a class="btn ghost" href="#talk/w${String(S.week).padStart(2, '0')}">Open the week ${S.week} talk</a></section>` : ''}
      ${isDiag ? '<p class="small kick">You can see this again any time: More, "The first check".</p>' : ''}
      <a class="btn" href="#today">Back to Today</a>`, {}, 'session');
    try { localStorage.removeItem(CUR); } catch (e) { /* nothing to remove */ }
  };

  /* ---------------- the pages ---------------- */
  const TABS = [['today', 'Today', ICON.today], ['grammar', 'Grammar', ICON.grammar], ['read', 'Read', ICON.mic], ['words', 'Words', ICON.words], ['write', 'Write', ICON.write], ['progress', 'Progress', ICON.progress]];
  const tabs = cur => { $('tabs').innerHTML = TABS.map(([h, name, icon]) => `<a href="#${h}"${h === cur ? ' aria-current="page"' : ''}>${icon}${name}</a>`).join(''); };
  const talkDone = id => Boolean(noteOf('r.' + id));

  function viewToday() {
    const n = EN.currentDay(P), day = n && EN.day(n), cur = resumable(), c = EN.counts(P, today());
    const wk = PLAN.weekOf(n || EN.TOTAL_DAYS), week = PLAN.WEEKS[wk - 1];
    const warm = warmNow().length, doneToday = LOG.hist.some(e => e.d === today() && e.k === 'day');
    // The checkpoint of the week just finished is offered before the next week's first day.
    const cpWeek = n === null ? 24 : n > 1 && (n - 1) % 6 === 0 ? (n - 1) / 6 : 0;
    const cp = cpWeek && EN.WEEKS[cpWeek] && EN.WEEKS[cpWeek].check && !(P[EN.checkKey(cpWeek)] && P[EN.checkKey(cpWeek)].s) ? cpWeek : 0;
    const sw = cp || wk;                                    // the week shown in the strip
    const strip = `<div class="week" aria-label="This week">${[1, 2, 3, 4, 5, 6].map(d => { const k = PLAN.dayOf(sw, d); return `<div class="${EN.isDayDone(P, k) ? 'done' : k === n ? 'now' : ''}"><b>${k}</b>Day</div>`; }).join('')}<div class="${P[EN.checkKey(sw)] && P[EN.checkKey(sw)].s ? 'done' : cp ? 'now' : ''}"><b>T</b>Test</div></div>`;
    const cpCard = cp ? `<section class="card ring"><div class="between"><h2>${esc(EN.WEEKS[cp].check.title)}</h2><span class="kick">about 20 min</span></div><p class="small">A mixed test of the week, the first paragraph read again, and one longer piece of writing. Do it before the next week starts.</p><button type="button" class="btn" data-a="cp">${cur && cur.kind === 'check' ? 'Continue the checkpoint' : 'Start the checkpoint'}</button></section>` : '';
    let main;
    if (day) {
      const t = EN.dayTime(day, warm), m = s => `${Math.max(1, Math.round(s / 60))} min`;
      const rows = [
        ['', 'Warm-up', warm ? `${plural(warm, 'review')} from earlier days` : n === 1 ? 'Reviews start tomorrow' : 'Nothing due today', warm ? m(t.warm) : '0 min'],
        ['c1', 'Story', `Listen: ${day.story.title}`, m(t.story)],
        ['c2', 'Pattern', `${day.pattern.name} (${day.pattern.short})`, m(t.pattern)],
        ['c3', 'Words', `${day.words.length} words from the story`, m(t.words)],
        ['c4', 'Voice', `${day.sound.def.name}, then read the story aloud`, m(t.sound + t.read)],
        ['c2', 'Speak', day.speak.title, m(t.speak)],
      ];
      const going = cur && cur.day === n && cur.kind === 'full';
      main = `<section class="card sess" style="gap:0"><div class="between" style="padding-bottom:6px"><b>Today's session</b><span class="kick">about ${Math.round(t.total / 60)} min</span></div>
          ${rows.map((r, i) => `<div class="st"><div class="n ${r[0]}">${i + 1}</div><div class="grow"><div class="stn">${r[1]}</div><div class="wh">${esc(r[2])}</div></div><span class="mn">${r[3]}</span></div>`).join('')}</section>
        ${doneToday && !going ? '<p class="small kick">You finished a day today. The next one is better tomorrow: sleep is when it sticks.</p>' : ''}
        <button type="button" class="btn" data-a="${going ? 'resume' : 'start'}">${going ? 'Continue the session' : doneToday ? `Start day ${n} anyway` : 'Start the session'}</button>
        <button type="button" class="btn ghost" data-a="short">Short day: warm-up, read aloud, speak · 10 min</button>`;
    } else if (n) {
      const last = EN.day(n - 1);
      main = `<section class="card"><h2>Day ${n} is being written</h2><p>You have done every day that is written so far. More days follow. Until then the Grammar and Write tabs, the reviews and the weekly talk keep you moving.</p></section>
        ${last ? `<button type="button" class="btn${cp ? ' ghost' : ''}" data-a="review">${warm ? `Do today's reviews (${warm}) and read aloud` : 'Read a story aloud'}</button>` : ''}`;
    } else main = '<section class="card"><h2>The course is finished.</h2><p>Keep the reviews and the weekly talk going.</p></section>';
    const first = !diagOf() && (n || 99) <= 6 ? `<section class="card"><div class="between"><h2>The first check</h2><span class="kick">12 min, once</span></div><p class="small">Forty-two quick questions and one paragraph read aloud. It shows which patterns and sounds to watch, and it is your "before" recording.</p><a class="btn ghost" href="#first">Open the first check</a></section>` : '';
    paint(`<div><p class="kick">Week ${sw} · ${esc(PLAN.WEEKS[sw - 1].situation)}</p><h1>${esc(day && !cp ? `Today: ${day.title.charAt(0).toLowerCase()}${day.title.slice(1)}` : cp ? 'Today: the checkpoint' : 'Today')}</h1></div>
      ${strip}${cpCard}${main}${first}
      <section class="card"><div class="between"><h2>Talk partner</h2><span class="kick">10 min, once a week</span></div><p class="small">${talkDone('base') ? 'A real conversation with ChatGPT or Claude. The report it writes feeds your mistake bank.' : 'Start here if you can: a first talk with ChatGPT or Claude finds your real mistakes, and the course then works on those.'}</p><a class="btn ghost" href="#talk${talkDone('base') ? '' : '/base'}">${talkDone('base') ? 'Open the talks' : 'Do the first talk'}</a></section>
      ${c.bank ? `<p class="small kick">Mistake bank: ${plural(c.bank, 'item')} still to clear. <a href="#more">See them</a></p>` : ''}
      <div class="two">${EN.day(n) ? `<a class="btn ghost" href="#day/${n}">Whole lesson on one page</a>` : '<span></span>'}<a class="btn ghost" href="#path">Day-by-day plan</a></div>
      ${(() => {
        const rows = [];
        if (EN.GRAMMAR) { const days = GDAYS(), i = days.findIndex(d => !gDone(d)); if (i >= 0) rows.push([gHref(days[i], i), 'Grammar', `Day ${i + 1} of ${days.length}: ${gTitle(days[i])}`, '15 min']); }
        { const days = WDAYS(), d = days.find(x => x.x.words.some(w => !w.lesson && !wst(w.id))); if (d) rows.push([`#words/s/${d.x.id}`, 'Words', `8 new words from "${d.x.name}"`, '10 min']); const due = dueWords().length; if (due) rows.push(['#words', 'Word review', `${Math.min(due, 20)} words are due today`, '5 min']); }
        { const cols = EN.PASSAGES || [], last = new Set(LOG.hist.filter(e => e.k === 'read').map(e => e.slug)); let nx = null, k = 0, n = 0; for (let i = 0; cols.some(c => c.passages[i]); i++) cols.forEach(c => { if (c.passages[i]) { n++; if (!nx && !last.has('p.' + c.passages[i].id)) { nx = c.passages[i]; k = n; } } }); if (nx) rows.push([`#read/p/${nx.id}`, 'Read aloud', `Day ${k}: ${nx.title}`, '10 min']); }
        { const l = LISTS().find(x => { const st = P['q.' + x.id]; return !st || !st.r; }); if (l) rows.push([`#grammar/l/${l.id}`, 'A list by heart', `Ten rows of "${l.name}"`, '5 min']); }
        rows.push(['#play', 'Games', 'Word sprint, pairs, sentence rush, verb forms', '3 min']);
        return `<section class="card" style="gap:0"><div style="padding-bottom:4px"><h2>Your day, piece by piece</h2><p class="small kick">Each line is today's step of its own day-by-day plan. Do one or do all.</p></div><div class="lst days">${rows.map(r => `<a href="${r[0]}"><div class="grow"><b>${esc(r[1])}</b><div class="small kick">${esc(r[2])}</div></div><span class="tag">${r[3]}</span></a>`).join('')}</div></section>`;
      })()}`, {
      cp: () => { if (cur && cur.kind === 'check') { S = cur; S.at = Date.now(); location.hash = '#s'; } else startSession(PLAN.dayOf(cp, 1), 'check', cp); },
      start: () => startSession(n, 'full'),
      resume: () => { S = cur; S.at = Date.now(); if (location.hash === '#s') route(); else location.hash = '#s'; },
      short: () => startSession(n, 'short'),
      review: () => { if (warm) startSession(n - 1, 'review'); else location.hash = `#read/${n - 1}`; },
    });
  }

  /* ---------------- Grammar: the 72 patterns, and every written lesson, open at any time ---------------- */
  const TOPICS = () => (EN.GRAMMAR ? EN.GRAMMAR.groups.flatMap(g => g.topics) : []);
  function viewTopic(id) {
    const all = TOPICS(), k = all.findIndex(x => x.id === id), t = all[k];
    if (!t) return false;
    const best = P[EN.topicKey(t.id)], prev = all[k - 1], nxt = all[k + 1];
    paint(`<div><p class="kick">${esc(t.name || 'Everyday grammar')} · ${k + 1} of ${all.length}${best && best.k ? ` · best ${best.k[0]} of ${best.k[1]}` : ''}</p><h1>${esc(t.title)}</h1></div>
      <p>${esc(t.use)}</p>
      ${t.anim ? '<section class="card"><h2>See it move</h2><p class="small kick" style="margin:0">Tap each tab and watch what changes.</p><div id="anim"></div></section>' : ''}
      <section class="card"><h2>The form</h2><div class="ftab">${t.form.map(r => `<span>${esc(r[0])}</span><span class="f">${esc(r[1])}</span><span class="x">${esc(r[2])}</span>`).join('')}</div></section>
      <section class="card" style="gap:0"><h2 style="padding-bottom:8px">The rules</h2>${t.rules.map((r, i) => `<div class="rule"><b>${i + 1}. ${esc(r.r)}</b><div class="exs">${r.ex.map(e => `<span>${esc(e)}</span>`).join('')}</div>${r.not ? `<span class="no strike small">${esc(r.not)}</span>` : ''}</div>`).join('')}</section>
      <section class="card"><h2>Common mistakes</h2>${t.traps.map(x => `<div class="trap"><span class="strike">${esc(x.wrong)}</span><b>${esc(x.right)}</b><span class="small">${esc(x.note)}</span></div>`).join('')}</section>
      <div id="run"><button type="button" class="btn" data-a="practise">Practise it · ${t.practice.length} questions</button></div>
      <div class="two">${prev ? `<a class="btn ghost" href="#grammar/t/${prev.id}">Back: ${esc(prev.title)}</a>` : '<span></span>'}${nxt ? `<a class="btn ghost" href="#grammar/t/${nxt.id}">Next: ${esc(nxt.title)}</a>` : '<span></span>'}</div>
      <a class="btn ghost" href="#grammar">All grammar</a>`, {
      practise: () => {
        const t0 = Date.now();
        RUN = Runner($('run'), t.practice, {
          label: 'Question', src: 'grammar', again: true,
          onItem: (it, ok) => { if (!ok) { EN.bankAdd(P, it.id, today()); saveP(); } },
          onFlag: it => { EN.bankDrop(P, it.id); saveP(); },
          onEnd: r => {
            RUN = null;
            const key = EN.topicKey(t.id), old = P[key], mins = Math.max(1, Math.round((Date.now() - t0) / 60000));
            if (!old || !old.k || r.right >= old.k[0]) P[key] = { s: true, d: (old && old.d) || today(), r: true, v: 0, n: null, t: mins, k: [r.right, r.total] };
            saveP(); logIt({ slug: key, k: 'grammar', mins, right: r.right, total: r.total });
            $('run').innerHTML = `<p class="msg good"><b>${r.right} of ${r.total}</b> right the first time. A wrong answer is in your mistake bank and returns in the warm-up.</p><button type="button" class="btn ghost" data-a="practise">Practise again</button>`;
          },
        });
        $('run').scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
    });
    if (t.anim) EN.anim.draw($('anim'), t.anim);
    return true;
  }
  /* The grammar day plan: one topic a day in the order of the syllabus, and a mixed review day after each group. */
  const GDAYS = () => { const out = []; EN.GRAMMAR.groups.forEach((g, gi) => { g.topics.forEach(t => out.push({ k: 'topic', t, g })); if (g.topics.length > 1) out.push({ k: 'review', g, id: `hr.g${gi + 1}` }); }); return out; };
  const gDone = d => Boolean(d.k === 'topic' ? P[EN.topicKey(d.t.id)] : P[d.id]);
  const gHref = (d, i) => (d.k === 'topic' ? `#grammar/t/${d.t.id}` : `#grammar/r/${i + 1}`);
  const gTitle = d => (d.k === 'topic' ? d.t.name || d.t.title : `Review day: ${d.g.name.replace(/^\d+\. /, '')}`);
  const mix = list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (list, n) => mix(list).slice(0, n);
  function mixedRun(title, kick, items, saveKey, back) {
    paint(`<div><p class="kick">${esc(kick)}</p><h1>${esc(title)}</h1></div><div id="run"></div><a class="btn ghost" href="${back}">Back</a>`, {});
    const t0 = Date.now();
    RUN = Runner($('run'), items, {
      label: 'Question', src: 'grammar', again: true,
      onItem: (it, ok) => { if (!ok) { EN.bankAdd(P, it.id, today()); saveP(); } },
      onFlag: it => { EN.bankDrop(P, it.id); saveP(); },
      onEnd: r => {
        RUN = null; const mins = Math.max(1, Math.round((Date.now() - t0) / 60000));
        if (saveKey) { const old = P[saveKey]; if (!old || !old.k || r.right >= old.k[0]) P[saveKey] = { s: true, d: (old && old.d) || today(), r: true, v: 0, n: null, t: mins, k: [r.right, r.total] }; saveP(); }
        logIt({ slug: saveKey || 'hr.mix', k: 'grammar', mins, right: r.right, total: r.total });
        $('run').innerHTML = `<p class="msg good"><b>${r.right} of ${r.total}</b> right the first time. A wrong answer is in your mistake bank and returns in the warm-up.</p>`;
      },
    });
  }
  function viewGrammarPlan() {
    const days = GDAYS(), cur = days.findIndex(d => !gDone(d));
    paint(`<div><p class="kick">One topic a day, about 15 minutes. After each group, one day of mixed questions.</p><h1>Grammar, day by day</h1></div>
      <section class="card" style="gap:0"><div class="lst days">${days.map((d, i) => `<a href="${gHref(d, i)}"><span class="dn">${i + 1}</span><div class="grow"><b>${esc(gTitle(d))}</b><div class="small kick">${d.k === 'topic' ? esc(d.t.name ? d.t.title : d.t.use) : 'Mixed questions from every topic of the group'}</div></div>${gDone(d) ? '<span class="tag ok">done</span>' : i === cur ? '<span class="tag on">today</span>' : ''}</a>`).join('')}</div></section>
      <a class="btn ghost" href="#grammar">All grammar</a>`, {});
  }
  /* Reference lists (js/lists.js): the whole table, and ten rows a day. Progress is the unit q.<list>, k: [rows learnt, rows]. */
  const LISTS = () => EN.LISTS || [];
  const PER = 10;
  function viewList(id) {
    const l = LISTS().find(x => x.id === id); if (!l) return false;
    const rows = EN.listRows(l), st = P['q.' + l.id], done = Math.min(rows.length, st && st.k ? st.k[0] : 0), days = Math.ceil(rows.length / PER);
    const batch = rows.slice(done, done + PER), day = Math.floor(done / PER) + 1;
    const tr = r => `<div class="lrow" style="--c:${l.cols.length}">${r.map((c, i) => `<button type="button" class="${i === 0 ? 'k' : ''}" data-a="sayT" data-t="${esc(c.replace(/\(.*?\)/g, ''))}">${esc(c)}</button>`).join('')}</div>`;
    const head = `<div class="lrow hd" style="--c:${l.cols.length}">${l.cols.map(c => `<span>${esc(c)}</span>`).join('')}</div>`;
    const save = n => { P['q.' + l.id] = { s: true, d: (st && st.d) || today(), r: n >= rows.length, v: 0, n: null, t: 5, k: [Math.min(rows.length, n), rows.length] }; saveP(); };
    paint(`<div><p class="kick">A list to learn by heart · ${rows.length} rows · ${done} learnt</p><h1>${esc(l.name)}</h1></div>
      <p>${esc(l.about)}</p><p class="small kick">${esc(l.how)}</p>
      <section class="card"><h2>${batch.length ? `Day ${day} of ${days}: today's ${batch.length}` : 'You have gone through the whole list'}</h2>
        ${batch.length ? `<div class="ltab">${head}${batch.map(tr).join('')}</div><div id="run"><button type="button" class="btn" data-a="go">${l.quiz ? 'I have read them aloud. Test me' : 'I have read them aloud. Done for today'}</button></div>` : `<div id="run">${l.quiz ? '<button type="button" class="btn" data-a="mix">Test me on 15 from the whole list</button>' : ''}<button type="button" class="btn ghost" data-a="reset">Start the list again</button></div>`}
      </section>
      <section class="card" style="gap:0"><h2 style="padding-bottom:6px">The whole list</h2>${l.groups.map(g => `<div class="wk"><h3>${esc(g.name)}</h3>${g.note ? `<p class="small kick" style="margin:0 0 6px">${esc(g.note)}</p>` : ''}<div class="ltab">${head}${g.rows.map(tr).join('')}</div></div>`).join('')}</section>
      <a class="btn ghost" href="#grammar">All grammar</a>`, Object.assign({
      go: () => {
        if (!l.quiz) { save(done + batch.length); logIt({ slug: 'q.' + l.id, k: 'list', mins: 5 }); route(); return; }
        RUN = Runner($('run'), batch.map(r => EN.item(`ls.${l.id}.${rows.indexOf(r) + 1}`)), { label: 'Row', src: 'list', again: true,
          onItem: (it, ok) => { if (!ok) { EN.bankAdd(P, it.id, today()); saveP(); } },
          onEnd: r => { RUN = null; save(done + batch.length); logIt({ slug: 'q.' + l.id, k: 'list', mins: 5, right: r.right, total: r.total }); $('run').innerHTML = `<p class="msg good"><b>${r.right} of ${r.total}</b> right the first time. Tomorrow: the next ${PER}.</p><button type="button" class="btn ghost" data-a="again">Continue</button>`; } });
      },
      mix: () => { RUN = Runner($('run'), pick(rows, 15).map(r => EN.item(`ls.${l.id}.${rows.indexOf(r) + 1}`)), { label: 'Row', src: 'list', again: true, onItem: (it, ok) => { if (!ok) { EN.bankAdd(P, it.id, today()); saveP(); } }, onEnd: r => { RUN = null; $('run').innerHTML = `<p class="msg good"><b>${r.right} of ${r.total}</b> right the first time.</p><button type="button" class="btn ghost" data-a="again">Continue</button>`; } }); },
      reset: () => { save(0); route(); },
      again: () => route(),
    }, sayActs));
    return true;
  }
  function viewGrammar(a, b) {
    if (a === 't' && viewTopic(b)) return;
    if (a === 'l' && viewList(b)) return;
    if (a === 'plan' && EN.GRAMMAR) { viewGrammarPlan(); return; }
    if (a === 'r' && EN.GRAMMAR) { const d = GDAYS()[Number(b) - 1]; if (d && d.k === 'review') { const per = d.g.topics.length > 8 ? 2 : 3; mixedRun(gTitle(d), 'Mixed questions: no hint of which rule is being tested', d.g.topics.flatMap(t => pick(t.practice, per)), d.id, '#grammar/plan'); return; } }
    if (a === 'mix' && EN.GRAMMAR) { const seen = TOPICS().filter(t => P[EN.topicKey(t.id)]); mixedRun('Mixed practice', seen.length ? `15 questions from the ${seen.length} topics you have done` : '15 questions from the whole syllabus', pick((seen.length >= 3 ? seen : TOPICS()).flatMap(t => t.practice), 15), null, '#grammar'); return; }
    const day = a === 'd' ? EN.day(Number(b)) : null;
    if (day) {
      const p = day.pattern;
      paint(`<div><p class="kick">Week ${day.week} · ${esc(PLAN.WEEKS[day.week - 1].patterns[Math.floor(((day.n - 1) % 6) / 2)] || '')}</p><h1>${esc(p.name)}</h1></div>
        <section class="card fix2"><span class="tg" style="color:var(--bad)">Many say</span><span class="strike">${esc(p.wrong)}</span><span class="tg" style="color:var(--good)">Say</span><b>${esc(p.right)}</b></section>
        <section class="card" id="anim"></section>
        <section class="card"><h2>The pattern</h2><ol class="points">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ol></section>
        <section class="card"><h2>In the story of day ${day.n}</h2><div class="withs">${p.inText.map(x => `<span>${esc(x)}</span>`).join('')}</div></section>
        <div id="run"><button type="button" class="btn" data-a="practise">Practise it · ${p.drills.length} drills</button></div>
        <a class="btn ghost" href="#grammar">All grammar</a>`, {
        practise: () => {
          RUN = Runner($('run'), p.drills, {
            label: 'Drill', src: 'practice', again: true,
            onItem: (it, ok) => { if (!ok) { EN.bankAdd(P, it.id, today()); saveP(); } },
            onFlag: it => { EN.bankDrop(P, it.id); saveP(); },
            onEnd: r => { RUN = null; $('run').innerHTML = `<p class="msg good"><b>${r.right} of ${r.total}</b> right the first time. A wrong answer is in your mistake bank and returns in the warm-up.</p>`; },
          });
        },
      });
      EN.anim.frames($('anim'), p.anim);
      return;
    }
    const watch = diagWatch();
    const row = (w, name, i) => {
      const days = [PLAN.dayOf(w.n, 2 * i + 1), PLAN.dayOf(w.n, 2 * i + 2)].map(EN.day).filter(Boolean), fx = w.fix[i];
      return `<div class="gp"><div class="between"><b>${esc(name)}</b>${watch.has(`${w.n}-${i}`) ? '<span class="tag on">watch</span>' : ''}</div>
        <span class="strike small">${esc(fx[0])}</span><span class="small">${esc(fx[1])}</span>
        ${days.length ? `<div class="glinks">${days.map(d => `<a href="#grammar/d/${d.n}">${esc(d.pattern.name)}</a>`).join('')}</div>` : ''}</div>`;
    };
    paint(`<div><p class="kick">Rules first, then practice. Open at any time.</p><h1>Grammar</h1></div>
      ${EN.GRAMMAR ? (() => { const days = GDAYS(), i = days.findIndex(d => !gDone(d)), d = days[i]; return `<section class="card today"><p class="kick" style="margin:0">Day by day · ${i < 0 ? days.length : i} of ${days.length} days done</p>${d ? `<h2>Day ${i + 1}: ${esc(gTitle(d))}</h2><a class="btn" href="${gHref(d, i)}">Start today's topic</a>` : '<h2>You have finished the grammar plan</h2>'}<div class="two"><a class="btn ghost" href="#grammar/plan">The day-by-day plan</a><a class="btn ghost" href="#grammar/mix">Mixed practice · 15</a></div></section>`; })() : ''}
      ${LISTS().length ? `<section class="card" style="gap:0"><div style="padding-bottom:4px"><h2>Lists to learn by heart</h2><p class="small kick">Verb forms, word partners, prepositions, sounds and spellings. The whole list on one page, and ten rows a day.</p></div><div class="lst days">${LISTS().map(l => { const n = EN.listRows(l).length, st = P['q.' + l.id], k = st && st.k ? st.k[0] : 0; return `<a href="#grammar/l/${l.id}"><div class="grow"><b>${esc(l.name)}</b><div class="small kick">${n} rows</div></div><span class="tag ${k >= n ? 'ok' : k ? 'on' : ''}">${k ? `${k} of ${n}` : 'open'}</span></a>`; }).join('')}</div></section>` : ''}
      ${EN.GRAMMAR ? `<section class="card" style="gap:0"><div style="padding-bottom:4px"><h2>English grammar: the full syllabus</h2><p class="small kick">${TOPICS().length} of ${TOPICS().length + EN.GRAMMAR.groups.reduce((n, g) => n + (g.coming || []).length, 0)} topics written. Each one: the rules, the common mistakes, then 12 questions.</p></div>
        ${EN.GRAMMAR.groups.map(g => `<div class="wk"><div class="hd"><span>${esc(g.name)}</span></div><div class="lst days">${(g.order || g.topics.map(t => t.id)).map(id => g.topics.find(t => t.id === id) || (g.coming || []).find(c => c.id === id)).filter(Boolean).map(t => { if (!t.title) return `<div><div class="grow"><b class="kick">${esc(t.name)}</b></div><span class="tag">coming</span></div>`; const b = P[EN.topicKey(t.id)]; return `<a href="#grammar/t/${t.id}"><div class="grow"><b>${esc(t.name || t.title)}</b><div class="small kick">${esc(t.name ? t.title : t.use)}</div></div>${b && b.k ? `<span class="tag ${b.k[0] >= b.k[1] - 1 ? 'ok' : 'on'}">${b.k[0]} of ${b.k[1]}</span>` : '<span class="tag">open</span>'}</a>`; }).join('')}</div></div>`).join('')}</section>
      <div><h2>The course's 72 sentence patterns</h2><p class="small kick">Each one starts from a common mistake. The daily session teaches them in this order.</p></div>` : ''}
      <p class="small">Open any lesson that is written, in any order and as often as you like. It does not change your daily session.${watch.size ? ' "watch" marks what you missed in the first check.' : ''}</p>
      ${PLAN.STAGES.map(st => `<section class="card" style="gap:0"><div style="padding-bottom:8px"><h2>Stage ${st.n}: ${esc(st.name)}</h2></div>
        ${PLAN.WEEKS.filter(w => w.n >= st.weeks[0] && w.n <= st.weeks[1]).map(w => `<div class="wk"><div class="hd"><span>${w.n}. ${esc(w.situation)}</span>${w.ready ? '' : '<span class="tag">lessons coming</span>'}</div>${w.patterns.map((name, i) => row(w, name, i)).join('')}</div>`).join('')}</section>`).join('')}`, {});
  }

  /* ---------------- Write: every writing task, open at any time ---------------- */
  function viewWrite(arg) {
    const cur = EN.currentDay(P) || EN.TOTAL_DAYS + 1, cid = n => 't.c' + String(n).padStart(2, '0');
    const days = Object.values(EN.DAYS).filter(d => d.write && d.n <= cur).sort((x, y) => x.n - y.n);
    const pieces = Object.values(EN.WEEKS).filter(W => W.check && EN.isDayDone(P, PLAN.dayOf(W.n, 6)));
    const m = /^c(\d+)$/.exec(arg || ''), W = m && pieces.find(x => x.n === Number(m[1])), day = !m && arg ? days.find(d => d.n === Number(arg)) : null;
    if (W || day) {
      const task = W ? W.check.piece : day.write;
      paint(`<div><p class="kick">${esc(W ? `Week ${W.n} · the longer piece` : `Day ${day.n} · ${day.title}`)}</p><h1>${esc(task.title)}</h1></div><div id="wtool"></div><a class="btn ghost" href="#write">All writing</a>`, {});
      writeTool($('wtool'), task, W ? cid(W.n) : 't.' + day.id);
      return;
    }
    const line = (href, title, sub, unit) => `<a href="${href}"><div class="grow"><b>${esc(title)}</b><div class="small kick">${esc(sub)}</div></div><span class="tag ${noteOf(unit) ? 'ok' : 'on'}">${noteOf(unit) ? 'written' : 'write'}</span></a>`;
    paint(`<div><p class="kick">A few sentences a day, and one longer piece a week</p><h1>Write</h1></div>
      <section class="card"><p class="small">Writing is slow speaking: you have time to choose the right small word. The page checks the shape of what you write. Your texts go into "Copy my results" on the Progress page, so that they can be read and corrected.</p></section>
      <section class="card" style="gap:0"><div class="lst">${days.map(d => line(`#write/${d.n}`, d.write.title, `Day ${d.n} · ${d.write.min} sentences`, 't.' + d.id)).join('')}${pieces.map(x => line(`#write/c${x.n}`, x.check.piece.title, `Week ${x.n} · ${x.check.piece.min} sentences or more`, cid(x.n))).join('')}</div></section>`, {});
  }

  function viewFirst() {
    const g = diagOf(), cur = resumable();
    paint(`<div><p class="kick">Once, before or beside day 1 · about 12 minutes</p><h1>The first check</h1></div>
      ${g ? `${diagHtml(g)}<p class="small kick">Taken on ${esc(fmtDay(g.d))}.</p>` : '<section class="card"><p>Forty-two quick questions on sentence patterns, work words and sounds, then one paragraph read aloud. It teaches nothing. It shows where you start, so that you can see the change later.</p><p class="small kick">Use earphones if you can: eight questions ask what you hear.</p></section>'}
      <button type="button" class="btn${g ? ' ghost' : ''}" data-a="go">${cur && cur.kind === 'diag' ? 'Continue the first check' : g ? 'Take it again' : 'Start the first check'}</button>`, {
      go: () => { if (cur && cur.kind === 'diag') { S = cur; S.at = Date.now(); location.hash = '#s'; } else startSession(1, 'diag'); },
    });
  }

  /* ---------------- One day, everything on one page ---------------- */
  function viewDay(arg) {
    const day = EN.day(Number(arg));
    if (!day) { viewPath(); return; }
    const s = day.story, text = EN.parseStory(s), p = day.pattern, so = day.sound, def = so.def, sp = day.speak, wr = day.write;
    const cur = EN.currentDay(P), prev = EN.day(day.n - 1), nxt = EN.day(day.n + 1);
    const ask = it => it.t === 'fix' ? `<span class="strike">${esc(it.wrong)}</span>` : it.t === 'order' ? `Put in order: ${esc(it.tiles.join(' / '))}` : it.t === 'dictate' ? 'Listen and type' : it.t === 'place' ? `Add the missing word: ${esc(it.words.join(' '))}` : it.t === 'stress' ? `Strong part of "${esc(it.w)}"` : it.t === 'hear' ? `Listen: ${esc(it.options.join(' or '))}` : it.t === 'say' ? 'Say' : `${esc(it.q)}${it.options && !(it.q || '').includes('___') ? ` <span class="kick">(${esc(it.options.join(' / '))})</span>` : ''}`;
    const item = (it, i) => `<div class="qa"><span class="dn">${i + 1}</span><div class="grow"><span class="small">${ask(it)}</span><b>${esc(it.t === 'say' ? it.text : EN.answerText(it))}</b>${it.why ? `<span class="small kick">${esc(it.why)}</span>` : ''}</div></div>`;
    const frameText = line => line.map(x => typeof x === 'string' ? x : x.pick ? `[${x.options.join(' / ')}]` : `[${x.ph}]`).join('');
    const sec = (id, kick, title, body) => `<section class="card" id="${id}"><div><p class="kick">${kick}</p><h2>${esc(title)}</h2></div>${body}</section>`;
    paint(`<div><p class="kick">Week ${day.week} · day ${day.n} of ${EN.TOTAL_DAYS}${EN.isDayDone(P, day.n) ? ' · done' : ''}</p><h1>${esc(day.title)}</h1></div>
      <nav class="glinks">${[['d-story', 'Story'], ['d-pattern', 'Pattern'], ['d-drills', 'Drills'], ['d-words', 'Words'], ['d-sound', 'Sound'], ['d-write', 'Write'], ['d-speak', 'Speak']].map(x => `<a href="#" data-a="jump" data-to="${x[0]}">${x[1]}</a>`).join('')}</nav>
      ${day.n === cur ? '<a class="btn" href="#today">This is today\'s lesson: start the session</a>' : ''}
      ${sec('d-story', '1 · Story and the paragraph to read aloud', s.title, `<p class="para tap" id="para">${text.words.map(w => `<span class="w" data-a="sent" data-s="${w.s}">${w.strong ? `<b>${esc(w.w)}</b>` : esc(w.w)} </span>`).join('')}</p>
        <p class="small kick">${A.canListen ? 'Tap a sentence to hear it. ' : ''}Bold words are said stronger.</p>
        <div class="lst">${s.questions.map(q => `<div><div class="grow"><span class="small">${esc(q.q)}</span><br><b>${esc(q.options[q.answer])}</b></div></div>`).join('')}</div>
        <a class="btn ghost" href="#read/${day.n}">Read it aloud and record</a>`)}
      ${sec('d-pattern', '2 · Sentence pattern', p.name, `<div class="trap"><b class="small">Many say</b><span class="strike">${esc(p.wrong)}</span><b class="small">Say</b><b>${esc(p.right)}</b></div>
        <div id="anim"></div>
        <ul class="pts">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <div><span class="kick">In the story</span><div class="withs">${p.inText.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>`)}
      ${sec('d-drills', '3 · The ten drills, with answers', 'Drills', `<div class="qas">${p.drills.map(item).join('')}</div><a class="btn ghost" href="#grammar/d/${day.n}">Practise these drills</a>`)}
      <div id="d-words"><p class="kick">4 · Five words from the story</p></div>
      ${day.words.map(wordHtml).join('')}
      ${sec('d-sound', `5 · Sound · part ${so.part} of 3`, def.lead || def.name, `${def.kind === 'stress' ? `<p>${esc(def.how)}</p><p class="small">${esc(def.feel)}</p>` : ['a', 'b'].map(k => `<div class="gp"><b>${esc(def[k].label)}</b><span class="small">${esc(def[k].how)}</span><span class="small kick">${esc(def[k].feel)}</span><div class="withs">${def[k].words.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>`).join('')}
        <p class="small">${esc(so.tip)}</p>
        <div><span class="kick">In the story</span><div class="withs">${so.inText.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>
        <div class="qas">${so.pairs.concat(so.say || []).map(item).join('')}</div>`)}
      ${wr ? sec('d-write', '6 · Writing', wr.title, `<p>${esc(wr.ask)}</p><div class="lst">${(wr.need || []).concat(wr.avoid || []).map(c => `<div><span class="small">${esc(c.label)}</span></div>`).join('')}</div>
        <div class="exbox"><span class="kick">A model answer</span><br>${esc(wr.model)}</div><a class="btn ghost" href="#write/${day.n}">Write it now</a>`) : ''}
      ${sec('d-speak', '7 · Speaking', sp.title, `<p>${esc(sp.intro)}</p>
        ${sp.frames ? `<div class="lst">${sp.frames.map(l => `<div><b>${esc(frameText(l))}</b></div>`).join('')}</div>` : `<div class="lst">${sp.ask.map(q => `<div><div class="grow"><b>${esc(q.q)}</b><div class="small kick">${esc(q.yes)} / ${esc(q.no)}</div></div></div>`).join('')}</div>`}
        <div><span class="kick">Check yourself</span><ul class="pts">${sp.checklist.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
        <div class="exbox"><span class="kick">A model answer</span><br>${esc(sp.model)}</div>`)}
      <div class="two">${prev ? `<a class="btn ghost" href="#day/${prev.n}">Day ${prev.n}</a>` : '<span></span>'}${nxt ? `<a class="btn ghost" href="#day/${nxt.n}">Day ${nxt.n}</a>` : '<span></span>'}</div>
      <a class="btn ghost" href="#path">The day-by-day plan</a>`, Object.assign({
      sent: t => A.speak(text.sentences[Number(t.dataset.s)].plain),
      jump: t => { const n = $(t.dataset.to); if (n) n.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    }, wordActs));
    EN.anim.frames($('anim'), p.anim);
    drawBeats();
  }

  function viewPath() {
    const n = EN.currentDay(P) || EN.TOTAL_DAYS + 1;
    paint(`<div><p class="kick">24 weeks, 6 days a week, 20 to 25 minutes a day</p><h1>The day-by-day plan</h1></div>
      <p class="small">All 144 days. Open a written day to see its whole lesson on one page.</p>
      ${PLAN.STAGES.map(st => `<section class="card" style="gap:0"><div style="padding-bottom:8px"><h2>Stage ${st.n}: ${esc(st.name)}</h2><p class="small kick">${esc(st.d)}</p></div>
        ${PLAN.WEEKS.filter(w => w.n >= st.weeks[0] && w.n <= st.weeks[1]).map(w => {
          const days = [1, 2, 3, 4, 5, 6].map(d => PLAN.dayOf(w.n, d)), done = days.filter(d => EN.isDayDone(P, d)).length;
          const tag = done === 6 ? '<span class="tag ok">done</span>' : days.includes(n) && w.ready ? `<span class="tag on">${done} of 6</span>` : w.ready >= 6 ? '<span class="tag">ready</span>' : w.ready ? `<span class="tag">preview: ${w.ready} days</span>` : '<span class="tag">coming</span>';
          const rows = days.map((d, i) => {
            const day = EN.day(d), pat = w.patterns[Math.min(Math.floor(i / 2), w.patterns.length - 1)], snd = w.sounds[Math.min(Math.floor(i / 3), w.sounds.length - 1)];
            const mark = EN.isDayDone(P, d) ? '<span class="tag ok">done</span>' : d === n && day ? '<span class="tag on">today</span>' : '';
            return day ? `<a href="#day/${d}"><span class="dn">${d}</span><div class="grow"><b>${esc(day.title)}</b><div class="small kick">${esc(day.pattern.name)} · ${esc(day.sound.def.name)} · ${esc(day.words.map(x => x.w).join(', '))}</div></div>${mark}</a>`
              : `<div><span class="dn">${d}</span><div class="grow small">${esc(pat)}<div class="kick">Sound: ${esc(snd)}</div></div></div>`;
          }).join('');
          return `<div class="wk"><div class="hd"><span>${w.n}. ${esc(w.situation)}</span>${tag}</div><div class="lst days">${rows}<div><span class="dn">T</span><div class="grow small">Checkpoint: a mixed test, a paragraph again, a longer written piece, the weekly talk</div></div></div></div>`;
        }).join('')}</section>`).join('')}
      <p class="small kick">What 24 weeks can do: the 72 patterns behind most mistakes come out right, about 700 work words and phrases are yours to use, and you have your own script for about 25 work situations. It will not make you sound like a native speaker. Free conversation grows by talking, which is what the weekly talk is for.</p>`, {});
  }

  const ownStory = raw => {
    const text = String(raw || '').replace(/\s+/g, ' ').trim().replace(/[*|]/g, '');
    const sentences = (text.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || []).map(s => s.trim().replace(/([,;:])\s+/g, '$1 | ')).filter(Boolean);
    return { title: 'My own text', names: [], text: sentences };
  };
  function viewRead(arg, arg2) {
    const tool = (title, kick, story, key, unit) => {
      paint(`<div><p class="kick">${esc(kick)}</p><h1>${esc(title)}</h1></div><div id="tool"></div><a class="btn ghost" href="#read">All paragraphs</a>`, {});
      readTool($('tool'), story, key, { unit });
    };
    if (arg === 'own') {
      const story = ownStory(store.get('english.own', ''));
      if (story.text.length) { tool('My own text', 'Pauses are marked at commas and at the end of sentences.', story, 'own.read', 'own'); return; }
    }
    const cols = EN.PASSAGES || [], last = {}; LOG.hist.forEach(e => { if (e.k === 'read') last[e.slug] = e; });
    // one passage a day, taking the collections in turn, so that every week mixes sounds, work, interviews, confidence, ideas and life
    const order = []; for (let i = 0; cols.some(c => c.passages[i]); i++) cols.forEach(c => { if (c.passages[i]) order.push({ c, x: c.passages[i] }); });
    const pdone = x => Boolean(last['p.' + x.id]);
    if (arg === 'p') {
      const hit = order.find(o => o.x.id === arg2);
      if (hit) {
        const x = hit.x, k = order.indexOf(hit), nxt = order[k + 1];
        paint(`<div><p class="kick">${esc(hit.c.name)} · day ${k + 1} of ${order.length} · ${x.text.join(' ').split(/\s+/).length} words</p><h1>${esc(x.title)}</h1></div>
          <section class="card"><div><b>What this trains</b><p style="margin:2px 0 0">${esc(x.focus)}</p></div><div><b>How to read it</b><p style="margin:2px 0 0">${esc(x.tip)}</p></div>
            <div><b>Say these with care</b><div class="hards">${x.hard.map(h => `<button type="button" class="pick" data-a="hearW" data-t="${esc(h.w)}">${esc(h.w)} <span class="small kick">${esc(h.pr)}</span></button>`).join('')}</div></div></section>
          <div id="tool"></div>
          <div class="two"><a class="btn ghost" href="#read">All reading</a>${nxt ? `<a class="btn ghost" href="#read/p/${nxt.x.id}">Next: ${esc(nxt.x.title)}</a>` : '<span></span>'}</div>`, Object.assign({}, sayActs));
        readTool($('tool'), ownStory(x.text.join('\n\n')), `p.${x.id}.read`, { unit: 'p.' + x.id });
        return;
      }
    }
    if (arg === 'plan' && order.length) {
      const cur = order.findIndex(o => !pdone(o.x));
      paint(`<div><p class="kick">One passage a day, about 10 minutes: listen, shadow, record. The collections take turns, so every week trains sounds, work talk, interviews and confidence.</p><h1>Reading aloud, day by day</h1></div>
        <section class="card" style="gap:0"><div class="lst days">${order.map((o, i) => `<a href="#read/p/${o.x.id}"><span class="dn">${i + 1}</span><div class="grow"><b>${esc(o.x.title)}</b><div class="small kick">${esc(o.c.name)}</div></div>${pdone(o.x) ? '<span class="tag ok">done</span>' : i === cur ? '<span class="tag on">today</span>' : ''}</a>`).join('')}</div></section>
        <a class="btn ghost" href="#read">All reading</a>`, {});
      return;
    }
    const day = arg && EN.day(Number(arg));
    if (day && (EN.isDayDone(P, day.n) || day.n === EN.currentDay(P))) { tool(day.story.title, `Day ${day.n} · pause at each | mark, say the bold words stronger`, day.story, `${day.id}.read`, EN.dayKey(day.n)); return; }
    const cur = EN.currentDay(P), list = Object.values(EN.DAYS).filter(d => EN.isDayDone(P, d.n) || d.n === cur).sort((a, b) => b.n - a.n);
    const nextP = order.find(o => !pdone(o.x));
    paint(`<div><p class="kick">One paragraph a day, read aloud</p><h1>Read aloud</h1></div>
      ${order.length ? `<section class="card today"><p class="kick" style="margin:0">Day by day · ${order.filter(o => pdone(o.x)).length} of ${order.length} passages read</p>${nextP ? `<h2>Day ${order.indexOf(nextP) + 1}: ${esc(nextP.x.title)}</h2><a class="btn" href="#read/p/${nextP.x.id}">Read today's passage</a>` : '<h2>You have read every passage</h2>'}<a class="btn ghost" href="#read/plan">The day-by-day plan</a></section>
      ${cols.map(c => `<section class="card" style="gap:0"><div style="padding-bottom:4px"><h2>${esc(c.name)}</h2><p class="small kick">${esc(c.about)}</p></div><div class="lst days">${c.passages.map(x => { const e = last['p.' + x.id]; return `<a href="#read/p/${x.id}"><div class="grow"><b>${esc(x.title)}</b><div class="small kick">${x.text.join(' ').split(/\s+/).length} words${e && e.wpm ? ` · last time ${e.u === null || e.u === undefined ? '' : e.u + '% understood, '}${e.wpm} words a minute` : ''}</div></div>${e ? '<span class="tag ok">read</span>' : '<span class="tag">open</span>'}</a>`; }).join('')}</div></section>`).join('')}<h2 style="margin:8px 0 0">The stories of your day lessons</h2>` : ''}
      <section class="card" style="gap:0"><div class="lst">${list.map(d => { const e = last[EN.dayKey(d.n)]; return `<a href="#read/${d.n}"><div class="grow"><b>${esc(d.story.title)}</b><div class="small kick">Day ${d.n} · ${EN.parseStory(d.story).words.length} words${e && e.wpm ? ` · last time ${e.u === null ? '' : e.u + '% understood, '}${e.wpm} words a minute` : ''}</div></div><span class="tag on">Read</span></a>`; }).join('') || '<div class="kick">Your paragraphs appear here from day 1.</div>'}</div></section>
      <section class="card"><h2>Practise my own text</h2><p class="small kick">Paste what you must say tomorrow: a stand-up update, a demo opening, an email. It stays on this device.</p>
        <textarea class="inp wide" id="own" rows="5" placeholder="Paste or type your text here" ${NOFIX}>${esc(store.get('english.own', ''))}</textarea>
        <button type="button" class="btn ghost" data-a="own">Practise this text</button></section>`, {
      own: () => { const v = $('own').value.trim(); if (!v) return; try { localStorage.setItem('english.own', JSON.stringify(v.slice(0, 3000))); } catch (e) { /* not kept */ } location.hash = '#read/own'; },
    });
  }

  /* The Words tab: the word bank (js/bank.js) and the words in review. A word that is started, in a day lesson or here, is the
     unit w.<id> and returns in the warm-up. */
  const BANKL = () => (EN.BANK_DATA ? EN.BANK_DATA.lists : []);
  const wst = id => { const st = P['w.' + id]; return st && st.s ? st : null; };
  const dueWords = () => Object.values(EN.WORDS).filter(w => { const st = wst(w.id); return st && R.isDue(st, today()); }).sort((x, y) => wst(x.id).n.localeCompare(wst(y.id).n));
  const sayActs = { sayT: t => A.speak(t.dataset.t), hearW: t => A.speak(t.dataset.t, { model: true }) };
  const TAGS = { Easy: 'Easy', Medium: 'Medium', Hard: 'Hard', ok: 'fine at work', casual: 'friends only', avoid: 'not at work' };
  function bankWordHtml(w) {
    const st = wst(w.id), state = st ? (st.r ? '<span class="tag ok">mastered</span>' : '<span class="tag on">learning</span>') : '';
    const tap = (t, cls) => `<button type="button" class="${cls}" data-a="sayT" data-t="${esc(t)}">${esc(t)}</button>`;
    const head = `<div class="bwh"><button type="button" class="bww" data-a="hearW" data-t="${esc(w.say && w.list === 'global' ? w.say : w.w)}">${w.list === 'global' ? `<span class="strike">${esc(w.w)}</span> → ${esc(w.say)}` : esc(w.w)}</button><span class="small kick">${w.list === 'global' ? '' : esc(w.pos)}${w.pr ? ` · ${esc(w.pr)}` : ''}</span><span class="grow"></span>${w.lv || w.use ? `<span class="tag">${TAGS[w.lv || w.use]}</span>` : ''}${state}</div>`;
    return `<div class="bw" id="w-${w.id}">${head}<p>${esc(w.m)}</p>${w.list === 'global' ? `<span class="no strike small">${esc(w.wrong)}</span>` : ''}<div class="exs">${w.ex.map(e => tap(e, 'exb')).join('')}</div>${w.note ? `<p class="small kick">${esc(w.note)}</p>` : ''}${w.lesson ? `<p class="small kick">Taught in the lesson of day ${w.lesson}.</p>` : ''}</div>`;
  }
  function viewSet(id) {
    const L = BANKL().find(l => l.sets.some(x => x.id === id)); if (!L) return false;
    const k = L.sets.findIndex(x => x.id === id), set = L.sets[k], prev = L.sets[k - 1], nxt = L.sets[k + 1];
    const mine = set.words.filter(w => !w.lesson), fresh = mine.filter(w => !wst(w.id)), started = mine.length - fresh.length;
    const ROUND = 8;
    paint(`<div><p class="kick">${esc(L.name)} · set ${k + 1} of ${L.sets.length} · ${started} of ${mine.length} started</p><h1>${esc(set.name)}</h1></div>
      <div id="run">${fresh.length ? `<button type="button" class="btn" data-a="learn">Learn the next ${Math.min(ROUND, fresh.length)} words</button>` : '<p class="msg good">Every word of this set is in your reviews. They return in the warm-up after 1, 3, 7, 14 and 30 days.</p>'}</div>
      <p class="small kick">Tap a word or a sentence to hear it. Say each sentence aloud once: a word is yours only after you have said it.</p>
      <section class="card bwl" style="gap:0">${set.words.map(bankWordHtml).join('')}</section>
      <div class="two">${prev ? `<a class="btn ghost" href="#words/s/${prev.id}">Back: ${esc(prev.name)}</a>` : '<span></span>'}${nxt ? `<a class="btn ghost" href="#words/s/${nxt.id}">Next: ${esc(nxt.name)}</a>` : '<span></span>'}</div>
      <a class="btn ghost" href="#words">All words</a>`, Object.assign({
      learn: () => {
        const batch = set.words.filter(w => !w.lesson && !wst(w.id)).slice(0, ROUND), t0 = Date.now();
        if (!batch.length) return;
        $('run').innerHTML = `<section class="card" style="gap:0"><h2 style="padding-bottom:8px">Read these ${batch.length} first</h2>${batch.map(bankWordHtml).join('')}</section><button type="button" class="btn" data-a="quiz">I have read them aloud. Test me</button>`;
        ACT.quiz = () => {
          RUN = Runner($('run'), batch.map(w => w.review[0]).concat(batch.map(w => w.review[1])), {
            label: 'Question', src: 'word', again: true,
            onEnd: r => {
              RUN = null;
              batch.forEach(w => { P['w.' + w.id] = R.start(P['w.' + w.id], today()); });
              const mins = Math.max(1, Math.round((Date.now() - t0) / 60000));
              saveP(); logIt({ slug: 'v.' + set.id, k: 'words', mins, right: r.right, total: r.total });
              $('run').innerHTML = `<p class="msg good"><b>${r.right} of ${r.total}</b> right the first time. These ${batch.length} words are now in your reviews and return tomorrow in the warm-up.</p><a class="btn" href="#words/s/${set.id}" data-a="again">Continue</a>`;
            },
          });
          $('run').scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
        $('run').scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      again: () => { setTimeout(route, 0); },
    }, sayActs));
    return true;
  }
  /* The word plan: the bank in order, 8 new words a day. */
  const WDAYS = () => { let day = 0; return BANKL().flatMap(l => l.sets.map(x => { const n = x.words.filter(w => !w.lesson).length, from = day + 1; day += Math.ceil(n / 8); return { l, x, from, to: day, n }; })); };
  function viewWordPlan() {
    const days = WDAYS(), total = days.length ? days[days.length - 1].to : 0;
    paint(`<div><p class="kick">Eight new words a day, about 10 minutes. ${total} days for the whole bank, in the order of use for your career.</p><h1>Words, day by day</h1></div>
      ${BANKL().filter(l => l.sets.length).map(l => `<section class="card" style="gap:0"><div style="padding-bottom:4px"><h2>${esc(l.name)}</h2><p class="small kick">${esc(l.about)}</p></div><div class="lst days">${days.filter(d => d.l === l).map(d => { const k = d.x.words.filter(w => !w.lesson && wst(w.id)).length; return `<a href="#words/s/${d.x.id}"><span class="dn wide">${d.from === d.to ? d.from : `${d.from}-${d.to}`}</span><div class="grow"><b>${esc(d.x.name)}</b><div class="small kick">${d.n} words</div></div>${k >= d.n ? '<span class="tag ok">done</span>' : k ? `<span class="tag on">${k} of ${d.n}</span>` : ''}</a>`; }).join('')}</div></section>`).join('')}
      <a class="btn ghost" href="#words">All words</a>`, {});
  }
  function viewWords(a, b) {
    if (a === 's' && viewSet(b)) return;
    if (a === 'plan') { viewWordPlan(); return; }
    const list = Object.values(EN.WORDS).filter(w => wst(w.id)).sort((x, y) => (x.day || 999) - (y.day || 999) || x.w.localeCompare(y.w));
    const due = dueWords(), lists = BANKL(), total = lists.reduce((n, l) => n + l.sets.reduce((m, x) => m + x.words.length, 0), 0);
    const when = st => (st.r ? 'mastered' : R.isDue(st, today()) ? 'due today' : `next ${fmtDay(st.n)}`);
    paint(`<div><p class="kick">Words you can use, not only recognise</p><h1>Words</h1></div>
      <div class="tiles c2">
        <div class="tl"><b>${total}</b><span>words and phrases in the bank</span></div>
        <div class="tl"><b>${list.length}</b><span>started${list.filter(w => wst(w.id).r).length ? `, ${list.filter(w => wst(w.id).r).length} mastered` : ''}</span></div>
      </div>
      ${(() => { const days = WDAYS(), d = days.find(x => x.x.words.some(w => !w.lesson && !wst(w.id))); if (!days.length) return ''; const k = d ? d.x.words.filter(w => !w.lesson && wst(w.id)).length : 0; return `<section class="card today"><p class="kick" style="margin:0">Day by day · 8 new words a day</p>${d ? `<h2>Day ${d.from + Math.floor(k / 8)} of ${days[days.length - 1].to}: ${esc(d.x.name)}</h2><a class="btn" href="#words/s/${d.x.id}">Today's 8 words</a>` : '<h2>You have started every word of the bank</h2>'}<a class="btn ghost" href="#words/plan">The day-by-day plan</a></section>`; })()}
      <div id="run">${due.length ? `<button type="button" class="btn" data-a="due">Review ${Math.min(due.length, 20)} words due today</button>` : ''}</div>
      ${list.length ? `<details class="more"><summary><span class="grow">My words: ${list.length} in review</span></summary><div>${list.map(w => `<details class="more"><summary><span class="grow">${esc(w.w)}</span><span class="kick" style="font-weight:400">${when(wst(w.id))}</span></summary><div>${w.bank ? bankWordHtml(w) : wordHtml(w)}</div></details>`).join('')}</div></details>` : ''}
      <section class="card"><div><h2>The word bank</h2><p class="small kick">Eight lists, from the most useful for your career to the least. Open a set, read it aloud, then learn it 8 words at a time. Each day lesson also teaches five words from its story.</p></div>
        ${lists.map(l => `<div class="wk"><h3>${esc(l.name)}</h3><p class="small kick" style="margin:0 0 6px">${esc(l.about)}</p><div class="lst days">${l.sets.length ? l.sets.map(x => { const mine = x.words.filter(w => !w.lesson), n = mine.filter(w => wst(w.id)).length; return `<a href="#words/s/${x.id}"><div class="grow"><b>${esc(x.name)}</b><div class="small kick">${x.words.length} ${l.id === 'phrases' ? 'phrases' : 'words'}</div></div><span class="tag ${n && n === mine.length ? 'ok' : n ? 'on' : ''}">${n ? `${n} of ${mine.length}` : 'open'}</span></a>`; }).join('') : '<div><div class="grow"><b class="kick">Being written</b></div><span class="tag">coming</span></div>'}</div></div>`).join('')}
      </section>`, Object.assign({
      due: () => {
        const batch = dueWords().slice(0, 20);
        RUN = Runner($('run'), batch.map(w => EN.item(`w.${w.id}.r${((wst(w.id).v || 0) % w.review.length) + 1}`)), {
          label: 'Word', src: 'word',
          onItem: (it, ok) => { EN.wordResult(P, it.id.split('.')[1], ok, today()); saveP(); },
          onEnd: r => { RUN = null; logIt({ slug: 'v.due', k: 'words', mins: Math.max(1, Math.round(r.total / 3)), right: r.right, total: r.total }); $('run').innerHTML = `<p class="msg good"><b>${r.right} of ${r.total}</b> right. Each word moves to its next review date.</p><a class="btn ghost" href="#words" data-a="again">Continue</a>`; },
        });
      },
      again: () => { setTimeout(route, 0); },
    }, wordActs, sayActs));
    drawBeats();
  }

  function myResults() {
    const c = EN.counts(P, today()), reads = LOG.hist.filter(e => e.k === 'read');
    const lines = [`EagleHunt English results, ${today()}`, `Days done: ${c.days} of ${EN.TOTAL_DAYS}. Words learnt: ${c.words}. Mistake bank: ${c.bank} open, ${c.cleared} cleared.`, '', 'Reading aloud (date, unit, understood %, words a minute, pauses, missed words):'];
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
    PLAN.TALKS.filter(t => talkDone(t.id)).forEach(t => lines.push('', `Talk report ${t.id}:`, noteOf('r.' + t.id)));
    return lines.join('\n');
  }
  function viewProgress() {
    const c = EN.counts(P, today()), reads = LOG.hist.filter(e => e.k === 'read' && e.wpm);
    const firstOf = {}; reads.forEach(e => { if (e.slug !== 'own' && e.u !== null && e.u !== undefined && !firstOf[e.slug]) firstOf[e.slug] = e; });
    const bars = Object.values(firstOf).slice(-12), lastRead = reads[reads.length - 1];
    const tally = {}; reads.slice(-30).forEach(e => (e.m || []).forEach(w => { tally[w] = (tally[w] || 0) + 1; }));
    const trouble = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const talks = PLAN.TALKS.filter(t => talkDone(t.id)).map(t => ({ t, r: reportOf(t.id) }));
    paint(`<div><p class="kick">Measured from your own recordings and answers</p><h1>Your numbers</h1></div>
      <div class="tiles c2">
        <div class="tl"><b>${c.days} of ${EN.TOTAL_DAYS}</b><span>days done</span></div>
        <div class="tl"><b>${EN.streak(LOG, today())}</b><span>days in a row</span></div>
        <div class="tl"><b>${c.words}</b><span>words learnt${c.mastered ? `, ${c.mastered} mastered` : ''}</span></div>
        <div class="tl"><b>${c.bank}</b><span>in your mistake bank${c.cleared ? `; ${c.cleared} cleared` : ''}</span></div>
      </div>
      <section class="card"><h2>Reading aloud: words a machine understood</h2>
        ${bars.length ? `<div class="bars" role="img" aria-label="Understood by day: ${bars.map(e => e.u + ' percent').join(', ')}">${bars.map(e => `<div style="height:${Math.max(18, Math.round((e.u - 40) * 1.7))}px">${e.u}</div>`).join('')}</div><p class="small kick">The first take of each day, oldest on the left.${lastRead ? ` Latest pace: ${lastRead.wpm} words a minute.` : ''}</p>` : '<p class="small kick">Your first reading puts the first bar here. The number is the share of words a machine understood: a fair stand-in for a listener who does not know your accent.</p>'}
      </section>
      ${trouble.length ? `<section class="card"><h2>Words that were not understood</h2><div class="withs">${trouble.map(([w, k]) => `<span>${esc(w)}${k > 1 ? ` · ${k}` : ''}</span>`).join('')}</div><p class="small kick">From your last readings. These decide which sounds you practise more.</p></section>` : ''}
      ${talks.length ? `<section class="card"><h2>Talks</h2><div class="lst">${talks.map(({ t, r }) => `<a href="#talk/${t.id}"><div class="grow"><b>${esc(t.name)}</b><div class="small kick">${r.minutes ? r.minutes + ' min · ' : ''}${plural(r.mistakes.length, 'mistake')}${r.scores.clear ? ` · easy to understand ${r.scores.clear}/5` : ''}</div></div></a>`).join('')}</div></section>` : ''}
      <section class="card"><h2>Send your results to Claude</h2><p class="small kick">At the end of each stage, copy this and paste it into the chat where the course is written. The next lessons are shaped by it.</p><textarea class="prompt" readonly aria-label="Your results">${esc(myResults())}</textarea><button type="button" class="btn ghost" data-a="copy">Copy my results</button></section>`, {
      copy: t => copy(myResults(), t, 'Copied'),
    });
  }

  function viewTalk(id) {
    const talk = PLAN.TALKS.find(t => t.id === id), week = PLAN.weekOf(EN.currentDay(P) || EN.TOTAL_DAYS);
    if (!talk) {
      const open = PLAN.TALKS.filter(t => t.week <= week);
      paint(`<div><p class="kick">Real talk, once a week</p><h1>Talk partner</h1></div>
        <section class="card"><p>The course trains patterns, words and sounds. Speaking freely needs a partner. Once a week you talk for 10 minutes with ChatGPT or Claude, using a prompt from here. It writes a report, you paste it back, and your mistakes join your mistake bank.</p></section>
        <section class="card" style="gap:0"><div class="lst">${open.map(t => `<a href="#talk/${t.id}"><div class="grow"><b>${esc(t.name)}</b><div class="small kick">${esc(t.id === 'base' ? 'Find your real mistakes' : PLAN.WEEKS[t.week - 1].situation)}</div></div><span class="tag ${talkDone(t.id) ? 'ok' : 'on'}">${talkDone(t.id) ? 'done' : 'open'}</span></a>`).join('')}</div></section>`, {});
      return;
    }
    const prompt = EN.partnerPrompt(talk);
    let rep = reportOf(talk.id), msg = '', pasting = !rep;
    const shown = () => {
      if (pasting) return `<textarea class="inp wide" id="rep" rows="5" placeholder="Paste the report from ChatGPT or Claude" ${NOFIX}></textarea><button type="button" class="btn ghost" data-a="read">Read the report</button>${msg ? `<p class="msg bad">${esc(msg)}</p>` : ''}`;
      const s = rep.scores;
      return `<p class="msg good"><b>${rep.minutes ? `${rep.minutes} minutes · ` : ''}${plural(rep.mistakes.length, 'mistake')}${rep.mistakes.length ? ' added to your mistake bank' : ''}</b></p>
        ${Object.keys(s).length ? `<p class="small">Easy to understand ${s.clear || '-'}/5 · Grammar ${s.grammar || '-'}/5 · Words ${s.words || '-'}/5 · Flow ${s.flow || '-'}/5</p>` : ''}
        ${rep.mistakes.map(m => `<div class="mk"><span class="strike">${esc(m.said)}</span><b>${esc(m.better)}</b><span class="small kick">${esc(m.type)} · comes back in your warm-up</span></div>`).join('')}
        ${rep.unclear.length ? `<div><span class="kick">Words it could not catch</span><div class="withs">${rep.unclear.map(u => `<span>${esc(u.w)}${u.heard ? ` (heard "${esc(u.heard)}")` : ''}</span>`).join('')}</div></div>` : ''}
        ${rep.good ? `<p class="small"><b>Good:</b> ${esc(rep.good)}</p>` : ''}${rep.next ? `<p class="small"><b>Practise next:</b> ${esc(rep.next)}</p>` : ''}
        <button type="button" class="link" data-a="again">Paste another report for this talk</button>`;
    };
    paint(`<div><p class="kick">${esc(talk.id === 'base' ? 'Before or beside day 1' : `Week ${talk.week}`)} · 10 minutes</p><h1>${esc(talk.id === 'base' ? 'The first talk' : `Talk: ${PLAN.WEEKS[talk.week - 1].situation.replace(/^Stage review: /, '')}`)}</h1></div>
      <section class="card"><b>1. Copy the prompt</b><textarea class="prompt" readonly aria-label="The prompt">${esc(prompt)}</textarea><button type="button" class="btn" data-a="copy">Copy the prompt</button></section>
      <section class="card"><b>2. Talk</b><ol class="points"><li>Open ChatGPT or Claude on your phone and start a new chat.</li><li>Paste the prompt and send it.</li><li>Switch to voice (the microphone or headphones button) and talk. Earphones help.</li><li>After about 10 minutes say "report". If it reads the report aloud, end the voice chat: the text is in the chat.</li></ol></section>
      <section class="card" id="back"><b>3. Paste the report here</b>${shown()}</section>
      <p class="small kick">Reports are saved with your progress. At the end of each stage they shape the next lessons (Progress, "Send your results").</p>
      <a class="btn ghost" href="#talk">All talks</a>`, {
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
      paint(`<div><p class="kick">Three minutes, when you do not feel like studying</p><h1>Games</h1></div>
        ${GAMES.map(x => `<section class="card"><div class="between"><h2>${esc(x.name)}</h2>${gBest(x.id) ? `<span class="tag ok">best ${gBest(x.id)}</span>` : ''}</div><p style="margin:0">${esc(x.about)}</p><p class="small kick" style="margin:0">${esc(x.why)}</p><a class="btn" href="#play/${x.id}">Play</a></section>`).join('')}`, {});
      return;
    }
    const start = () => { paint(`<div><p class="kick">${esc(g.about)}</p><h1>${esc(g.name)}</h1></div><div id="game"></div>`, { again: start }, 'game'); ({ sprint: playSprint, pairs: playPairs, rush: playRush, forms: playForms })[g.id](alive); };
    paint(`<div><p class="kick">${esc(g.why)}</p><h1>${esc(g.name)}</h1></div><section class="card"><p style="margin:0">${esc(g.about)}</p>${gBest(g.id) ? `<p class="small kick" style="margin:0">Your best: ${gBest(g.id)}</p>` : ''}<button type="button" class="btn" data-a="start">Start</button></section><a class="btn ghost" href="#play">All games</a>`, { start });
  }

  function viewMore() {
    const s = A.settings(), voices = A.voices(), isDark = () => (document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
    const bank = Object.entries(P).filter(([u, st]) => u.startsWith('x.') && st && st.s && !st.r).sort((a, b) => (a[1].n || '').localeCompare(b[1].n || ''));
    const SLOTS = [['name', 'Name'], ['job', 'Job'], ['company', 'Company'], ['city', 'City']];
    paint(`<div><p class="kick">Your script, your mistakes, your settings</p><h1>More</h1></div>
      <section class="card"><h2>My lines</h2><p class="small kick">Your own facts. The speaking steps fill them in, and week by week they become your interview script.</p>
        <div class="frames">${SLOTS.map(([k, n]) => `<div class="fl"><span style="width:84px">${n}</span><input class="inp" style="flex:1" data-slot="${k}" aria-label="${n}" value="${esc(noteOf('l.' + k))}" autocomplete="off"></div>`).join('')}</div></section>
      <section class="card"><h2>Mistake bank (${bank.length})</h2>
        ${bank.length ? `<div class="lst">${bank.slice(0, 40).map(([u, st]) => { const it = getItem(u.slice(2)); return `<div><div class="grow"><b>${esc(it ? EN.answerText(it) : u.slice(2))}</b><div class="small kick">missed ${st.m || 1}x · right ${st.v || 0} of 3 · ${R.isDue(st, today()) ? 'due today' : 'next ' + fmtDay(st.n)}</div></div></div>`; }).join('')}</div>` : '<p class="small kick">Empty. An item you get wrong waits here and returns in the warm-up until you get it right three times.</p>'}</section>
      <section class="card"><h2>Voice and checks</h2>
        <label class="rowx"><span class="grow">Listening voice</span><select class="inp" id="accent"><option value="uk"${(s.accent || 'uk') === 'uk' ? ' selected' : ''}>British</option><option value="us"${s.accent === 'us' ? ' selected' : ''}>American</option><option value="in"${s.accent === 'in' ? ' selected' : ''}>Indian</option></select></label>
        ${voices.length ? `<label class="rowx"><span class="grow">Exact voice</span><select class="inp" id="voice" style="max-width:60%"><option value="">Best match</option>${voices.map(v => `<option value="${esc(v.voiceURI)}"${s.voice === v.voiceURI ? ' selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>` : '<p class="msg bad">This browser offers no English voice, so listening steps are silent here.</p>'}
        <label class="rowx"><span class="grow">Speed</span><select class="inp" id="rate"><option value="0.85"${s.rate === 0.85 ? ' selected' : ''}>Slower</option><option value="1"${!s.rate || s.rate === 1 ? ' selected' : ''}>Normal</option><option value="1.1"${s.rate === 1.1 ? ' selected' : ''}>Faster</option></select></label>
        <button type="button" class="btn ghost" data-a="test">Test the voice</button>
        <p class="small kick">Sound practice always uses a British or American voice, because the Indian voices can say v and w the same way.</p>
        <label class="ck"><input type="checkbox" id="check"${s.check === false ? '' : ' checked'}><span>Word check: let a machine tell me which words it understood</span></label>
        <p class="small kick">${A.serverReady() ? 'On. Your recording goes to the EagleHunt server to be turned into text, and is not kept there. Recordings themselves stay on this device.' : self.EH && EH.sync.connected() ? 'Sync is on, but you are offline or the check is switched off.' : 'The word check on a phone needs sync: turn it on once on the EagleHunt home page.'}</p></section>
      <section class="card"><h2>The course</h2><a class="btn ghost" href="#path">The day-by-day plan: 144 days</a><a class="btn ghost" href="#first">The first check</a><a class="btn ghost" href="#talk">Talk partner</a></section>
      <section class="card"><h2>Display</h2><button type="button" class="btn ghost" data-a="theme" id="theme">${isDark() ? 'Light mode' : 'Dark mode'}</button><a class="btn ghost" href="../../index.html">All courses, sync and the daily reminder</a></section>`, {
      test: () => A.speak('We review every Wednesday, and everyone is welcome to give advice.'),
      theme: () => { const n = isDark() ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', n); try { localStorage.setItem('dsa.theme', JSON.stringify(n)); } catch (e) { /* not kept */ } $('theme').textContent = isDark() ? 'Light mode' : 'Dark mode'; },
    });
    $('accent').addEventListener('change', e => A.saveSettings({ accent: e.target.value, voice: '' }));
    if ($('voice')) $('voice').addEventListener('change', e => A.saveSettings({ voice: e.target.value }));
    $('rate').addEventListener('change', e => A.saveSettings({ rate: Number(e.target.value) }));
    $('check').addEventListener('change', e => A.saveSettings({ check: e.target.checked }));
  }

  /* ---------------- routing ---------------- */
  function route() {
    const p = (location.hash || '#today').slice(1).split('/');
    { const n = EN.currentDay(P); $('dayno').textContent = n ? `Day ${n} of ${EN.TOTAL_DAYS}` : ''; }
    if (p[0] === 's') {
      if (!S || S.date !== today()) { S = resumable(); if (S) S.at = Date.now(); }
      if (!S) { location.replace('#today'); return; }
      tabs(''); SCREEN[S.screens[S.i]](); window.scrollTo(0, 0); return;
    }
    const V = { today: viewToday, path: viewPath, day: () => viewDay(p[1]), read: () => viewRead(p[1], p[2]), words: () => viewWords(p[1], p[2]), progress: viewProgress, talk: () => viewTalk(p[1]), more: viewMore, play: () => viewPlay(p[1]), grammar: () => viewGrammar(p[1], p[2]), write: () => viewWrite(p[1]), first: viewFirst };
    tabs(V[p[0]] ? (p[0] === 'day' ? 'path' : p[0]) : 'today');
    (V[p[0]] || viewToday)();
    document.title = `${({ path: 'Plan · ', day: 'Day plan · ', grammar: 'Grammar · ', write: 'Write · ', first: 'First check · ', read: 'Read aloud · ', words: 'Words · ', progress: 'Progress · ', talk: 'Talk partner · ', more: 'More · ', play: 'Games · ' })[p[0]] || ''}English · EagleHunt`;
    window.scrollTo(0, 0);
  }
  addEventListener('hashchange', route);
  // Progress changed by sync (another device) or by another tab: reload it, and redraw unless a session is open.
  const reloadSaved = keys => { if (!keys.some(k => ['english.p', 'english.notes', 'english.log', 'english.ans'].includes(k))) return; loadSaved(); if (document.body.dataset.mode !== 'session' && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '')) route(); };
  addEventListener('eh:changed', e => reloadSaved(e.detail.keys));
  addEventListener('storage', e => { if (e.key) reloadSaved([e.key]); });
  { const saved = store.get('dsa.theme', null); if (saved) document.documentElement.setAttribute('data-theme', saved); }   // one theme for the whole site; the key name is historical

  // Week files are loaded here, not by script tags, so a new week needs no change to index.html.
  const loadWeek = n => new Promise((res, rej) => { const s = document.createElement('script'); s.src = `js/weeks/w${String(n).padStart(2, '0')}.js`; s.onload = res; s.onerror = () => rej(new Error(`week ${n}`)); document.head.appendChild(s); });
  if (EN.BANK_DATA) EN.BANK_DATA.lists.forEach(l => EN.addBank(l.sets));
  (EN.LISTS || []).forEach(l => { if (l.quiz) EN.listRows(l).forEach((r, i) => { const it = EN.listItem(l, r); it.id = `ls.${l.id}.${i + 1}`; it.src = 'list'; EN.INDEX[it.id] = it; }); });
  TOPICS().forEach(t => EN.addItems(`gr.${t.id}.`, t.practice, 'grammar'));
  if (EN.DIAG) { const G = EN.DIAG; EN.addItems('g0.e', G.errors, 'diag'); EN.addItems('g0.w', G.words, 'diag'); EN.addItems('g0.s', G.sounds, 'diag'); EN.addItems('g0.t', G.stress, 'diag'); }
  Promise.all(PLAN.WEEKS.filter(w => w.ready).map(w => loadWeek(w.n))).then(route, () => { view.innerHTML = '<p class="msg bad">The course could not be loaded. Check your connection and reload the page.</p>'; });
})();
