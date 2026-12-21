// English course animations. Browser only.
//   frames  a sentence as coloured blocks; blocks slide to their new place when the sentence changes
//   mouth   a front view of the mouth for one sound (lips, teeth, tongue)
//   beats   the parts of a word as beats, the strong one bigger
//   time    a time line for a tense: a point, a span, a habit or a link to now, drawn in
(function (root) {
  'use strict';
  const EN = root.EN, esc = EN.esc;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PLAY = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l11-7z"/></svg>';

  // spec: { labels: { role: caption }, frames: [{ tab, blocks: [[role, text]], end, say, note }] }
  // A role appears at most once in a frame, so it is also the block's identity from frame to frame.
  function frames(el, spec, opts) {
    opts = opts || {};
    let cur = -1;
    el.innerHTML = `<div class="fr-tabs" role="group" aria-label="Versions of the sentence">${spec.frames.map((f, i) => `<button type="button" class="pick" data-fr="${i}" aria-pressed="false">${esc(f.tab)}</button>`).join('')}</div>
      <div class="fr-row" aria-live="polite"></div>
      <div class="fr-say"><button type="button" class="round" data-fr-say aria-label="Hear the sentence">${PLAY}</button><div><div class="mono fr-text"></div><div class="fr-note"></div></div></div>`;
    const row = el.querySelector('.fr-row');
    function show(i) {
      const f = spec.frames[i]; if (!f || i === cur) return;
      cur = i;
      const old = new Map([...row.querySelectorAll('.blk')].map(n => [n.dataset.k, n]));
      const was = new Map([...old].map(([k, n]) => [k, n.getBoundingClientRect()]));
      const box = row.getBoundingClientRect(), fresh = new Set(), line = [];
      f.blocks.forEach(([k, text], at) => {
        let n = old.get(k);
        if (n) old.delete(k);
        else { n = document.createElement('div'); n.className = `blk r-${k}`; n.dataset.k = k; n.innerHTML = `<b></b><span>${esc(spec.labels[k] || '')}</span>`; fresh.add(n); }
        n.querySelector('b').textContent = at === 0 ? EN.cap(text) : text;
        line.push(n);
      });
      // Blocks that are gone fade out where they stood, without holding a place in the row.
      old.forEach((n, k) => {
        const r = was.get(k);
        if (still()) { n.remove(); return; }
        Object.assign(n.style, { position: 'absolute', left: `${r.left - box.left}px`, top: `${r.top - box.top}px`, margin: 0 });
        n.classList.add('gone'); n.removeAttribute('data-k');
        n.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.6)' }], { duration: 260, easing: 'ease-in' }).onfinish = () => n.remove();
      });
      line.forEach(n => row.appendChild(n));
      row.dataset.end = f.end || '.';
      if (!still()) line.forEach(n => {
        const now = n.getBoundingClientRect(), a = was.get(n.dataset.k);
        if (fresh.has(n)) n.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' });
        else if (a && (Math.abs(a.left - now.left) > 1 || Math.abs(a.top - now.top) > 1)) n.animate([{ transform: `translate(${a.left - now.left}px, ${a.top - now.top}px)` }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
      el.querySelectorAll('[data-fr]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.fr) === i)));
      el.querySelector('.fr-text').textContent = f.say;
      el.querySelector('.fr-note').textContent = f.note;
      if (opts.onShow) opts.onShow(i);
    }
    el.addEventListener('click', e => {
      const t = e.target.closest('[data-fr]'); if (t) { show(Number(t.dataset.fr)); return; }
      if (e.target.closest('[data-fr-say]') && EN.audio) EN.audio.speak(spec.frames[cur].say);
    });
    show(0);
    return { show };
  }

  // Front view of a mouth. lips: half-width and half-height of the lips; open: the same for the dark opening;
  // teeth: 0 hidden, 1 top teeth showing; drop: how far the teeth come down over the bottom lip; tongue: 0 hidden, 1 tip between the teeth.
  const MOUTHS = {
    rest: { lips: [56, 22], open: [34, 3], teeth: 0, tongue: 0, alt: 'A mouth at rest' },
    v: { lips: [64, 34], open: [44, 12], teeth: 1, drop: 7, tongue: 0, alt: 'The mouth for v: the top teeth rest on the bottom lip' },
    w: { lips: [32, 36], open: [13, 12], teeth: 0, tongue: 0, alt: 'The mouth for w: the lips make a small round circle' },
    th: { lips: [60, 30], open: [42, 13], teeth: 1, tongue: 1, alt: 'The mouth for th: the tip of the tongue shows between the teeth' },
    s: { lips: [64, 24], open: [46, 8], teeth: 1, tongue: 0, alt: 'The mouth for s and z: the teeth are almost closed and the lips are a little wide' },
    t: { lips: [58, 28], open: [40, 11], teeth: 1, tongue: 0, alt: 'The mouth for t and d: the tongue stays hidden behind the top teeth' },
    p: { lips: [56, 18], open: [30, 1], teeth: 0, tongue: 0, alt: 'The mouth for p and b: the lips are closed, then burst open' },
    sh: { lips: [40, 34], open: [22, 12], teeth: 1, tongue: 0, alt: 'The mouth for sh: the lips are round and pushed forward, the teeth close together' },
    ee: { lips: [68, 22], open: [50, 7], teeth: 1, tongue: 0, alt: 'The mouth for ee: a wide smile, almost closed' },
    ih: { lips: [58, 26], open: [40, 10], teeth: 1, tongue: 0, alt: 'The mouth for the short i: relaxed, a little open' },
    e: { lips: [60, 31], open: [42, 15], teeth: 1, tongue: 0, alt: 'The mouth for e as in bed: half open' },
    a: { lips: [66, 40], open: [48, 24], teeth: 0, tongue: 0, alt: 'The mouth for a as in bad: wide and open, the jaw dropped' },
    ah: { lips: [52, 44], open: [34, 29], teeth: 0, tongue: 0, alt: 'The mouth for ah as in car: tall and open' },
    o: { lips: [40, 40], open: [22, 21], teeth: 0, tongue: 0, alt: 'The mouth for o: round and open' },
    oo: { lips: [30, 32], open: [12, 9], teeth: 0, tongue: 0, alt: 'The mouth for oo: a small tight circle' },
    uh: { lips: [54, 27], open: [36, 11], teeth: 0, tongue: 0, alt: 'The mouth for the weak vowel uh: relaxed, hardly open' },
    r: { lips: [42, 32], open: [24, 11], teeth: 0, tongue: 0, alt: 'The mouth for r: the lips a little round, the tongue touching nothing' },
    l: { lips: [58, 30], open: [40, 15], teeth: 1, tongue: 1, alt: 'The mouth for l: the tongue tip touches the ridge behind the top teeth' },
  };
  function mouth(el, key) {
    if (!el.querySelector('svg')) {
      el.innerHTML = `<svg class="mouth" role="img" viewBox="0 0 200 138">
        <ellipse class="m-lips" cx="100" cy="69" rx="64" ry="34"/><ellipse class="m-open" cx="100" cy="69" rx="44" ry="15"/>
        <g class="m-teeth"><rect x="66" y="64" width="68" height="24" rx="4"/><path d="M83 64v24M100 64v24M117 64v24"/></g>
        <ellipse class="m-tongue" cx="100" cy="90" rx="20" ry="9"/></svg>`;
    }
    const m = MOUTHS[key] || MOUTHS.rest, svg = el.querySelector('svg');
    svg.setAttribute('aria-label', m.alt);
    svg.querySelector('.m-lips').style.transform = `scale(${m.lips[0] / 64}, ${m.lips[1] / 34})`;
    svg.querySelector('.m-open').style.transform = `scale(${m.open[0] / 44}, ${m.open[1] / 15})`;
    svg.querySelector('.m-teeth').style.opacity = m.teeth ? 1 : 0;
    svg.querySelector('.m-teeth').style.transform = `translateY(${m.drop || 0}px)`;
    svg.querySelector('.m-tongue').style.opacity = m.tongue ? 1 : 0;
  }

  // The parts of a word as beats. pulse() plays them once, the strong part longer.
  function beats(el, syl, stress) {
    el.innerHTML = `<span class="beats">${syl.map((s, i) => `<span class="beat${i === stress ? ' strong' : ''}">${esc(i === stress ? s.toUpperCase() : s)}</span>`).join('')}</span>`;
    const parts = [...el.querySelectorAll('.beat')];
    return {
      pulse() {
        if (still()) return;
        let t = 0;
        parts.forEach((p, i) => { const d = i === stress ? 420 : 200; p.animate([{ transform: 'none' }, { transform: `scale(${i === stress ? 1.28 : 1.08})` }, { transform: 'none' }], { duration: d, delay: t, easing: 'ease-out' }); t += d; });
      },
    };
  }

  // A whole line with its tune: *word strong, ~word weak and quick, " | " a short pause; end 'up' or 'down' draws
  // an arrow after the last word. pulse() beats the strong words in turn. Used by the sound kind 'line'.
  function line(el, text, end) {
    const toks = String(text).split(/\s+/).filter(Boolean);
    el.innerHTML = `<span class="tune">${toks.map(t => t === '|' ? '<span class="tp" aria-label="pause">|</span>'
      : t[0] === '*' ? `<span class="tw st">${esc(t.slice(1))}</span>` : t[0] === '~' ? `<span class="tw wq">${esc(t.slice(1))}</span>` : `<span class="tw">${esc(t)}</span>`).join(' ')}${end ? `<span class="tend ${end === 'up' ? 'up' : 'down'}" aria-label="the voice goes ${end}">${end === 'up' ? '&#8599;' : '&#8600;'}</span>` : ''}</span>`;
    const strong = [...el.querySelectorAll('.tw.st')];
    return {
      pulse() {
        if (still()) return;
        strong.forEach((p, i) => p.animate([{ transform: 'none' }, { transform: 'scale(1.25)' }, { transform: 'none' }], { duration: 380, delay: 150 + i * 520, easing: 'ease-out' }));
      },
    };
  }

  // A time line for a tense. spec: { kind: 'time', frames: [{ tab, say, note, marks: [mark] }] }
  // mark: { k: 'point', at, label } an action at one moment · { k: 'span', from, to, label } an action going on ·
  //       { k: 'link', from, to } a bridge from an earlier moment to a later one (to now, it says the result matters now) ·
  //       { k: 'many', from, to, label } a habit. Positions run from -4 (far past) through 0 (now) to 4 (far future).
  // Each frame draws itself in: a point drops onto the line, a span grows from where it starts, a link is drawn as an
  // arrow, a habit ticks in dot by dot. Tap the picture to play it again. Under reduced motion the end state is shown.
  let tlN = 0;
  function time(el, spec) {
    let cur = -1;
    const X = v => 170 + v * 37, Y = 78, id = `tl${++tlN}`;
    el.innerHTML = `<div class="fr-tabs" role="group" aria-label="Versions of the sentence">${spec.frames.map((f, i) => `<button type="button" class="pick" data-fr="${i}" aria-pressed="false">${esc(f.tab)}</button>`).join('')}</div>
      <svg class="tl-svg" viewBox="0 0 340 118" role="img" aria-label="Time line" data-tl-replay>
        <defs><linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".15"/><stop offset=".5" stop-color="currentColor" stop-opacity=".55"/><stop offset="1" stop-color="currentColor" stop-opacity=".15"/></linearGradient>
          <marker id="${id}m" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1l8 4-8 4z" class="tl-head"/></marker></defs>
        <rect x="${X(0)}" y="18" width="${X(4) - X(0) + 14}" height="${Y - 4}" class="tl-fut" rx="10"/>
        <line x1="12" y1="${Y}" x2="328" y2="${Y}" class="tl-axis" stroke="url(#${id}g)"/>
        ${[-4, -3, -2, -1, 1, 2, 3, 4].map(v => `<line x1="${X(v)}" y1="${Y - 3}" x2="${X(v)}" y2="${Y + 3}" class="tl-tick"/>`).join('')}
        <circle cx="${X(0)}" cy="${Y}" r="11" class="tl-pulse"/><line x1="${X(0)}" y1="22" x2="${X(0)}" y2="${Y + 12}" class="tl-now"/>
        <text x="${X(0)}" y="${Y + 30}" class="tl-cap tl-capnow" text-anchor="middle">now</text>
        <text x="16" y="${Y + 30}" class="tl-cap">past</text><text x="324" y="${Y + 30}" class="tl-cap" text-anchor="end">future</text><g class="tl-marks"></g></svg>
      <div class="fr-say"><button type="button" class="round" data-fr-say aria-label="Hear the sentence">${PLAY}</button><div><div class="mono fr-text"></div><div class="fr-note"></div></div></div>`;
    const g = el.querySelector('.tl-marks'), svg = el.querySelector('svg');
    const lab = (x, t, y) => (t ? `<text x="${Math.max(36, Math.min(304, x))}" y="${y || Y - 30}" class="tl-lab" text-anchor="middle">${esc(t)}</text>` : '');
    // Each mark is one <g> so it can be animated as a whole; `data-a` names how it comes in.
    const mark = (m, k, all) => {
      const high = all.filter(o => o.label && o.k !== 'link').length > 1 && k % 2 === 1;     // two labels: the second sits higher
      const ly = high ? Y - 46 : Y - 26;
      if (m.k === 'point') return `<g data-a="drop"><circle cx="${X(m.at)}" cy="${Y}" r="12" class="tl-halo"/><circle cx="${X(m.at)}" cy="${Y}" r="7" class="tl-pt"/>${lab(X(m.at), m.label, ly)}</g>`;
      if (m.k === 'span') return `<g data-a="grow"><rect x="${X(m.from)}" y="${Y - 8}" width="${X(m.to) - X(m.from)}" height="16" rx="8" class="tl-span"/>${lab((X(m.from) + X(m.to)) / 2, m.label, ly - 2)}</g>`;
      if (m.k === 'many') { let o = ''; for (let v = m.from; v <= m.to; v++) o += `<circle cx="${X(v)}" cy="${Y}" r="5" class="tl-pt tl-dot"/>`; return `<g data-a="tick">${o}${lab((X(m.from) + X(m.to)) / 2, m.label, ly)}</g>`; }
      if (m.k === 'link') { const a = X(m.from), b = X(m.to), h = Math.min(54, 22 + Math.abs(b - a) / 4); return `<g data-a="draw"><path d="M${a} ${Y - 10} Q${(a + b) / 2} ${Y - 10 - h} ${b - 2} ${Y - 11}" pathLength="1" class="tl-link" fill="none" marker-end="url(#${id}m)"/>${lab((a + b) / 2, m.label, Y - 14 - h / 2 - 8)}</g>`; }
      return '';
    };
    function play() {
      const kids = [...g.children];
      if (still()) return;
      kids.forEach((n, k) => {
        const delay = 120 + k * 360, how = n.dataset.a, ease = 'cubic-bezier(.2,.8,.2,1)';
        const text = n.querySelector('text'); if (text) text.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: delay + 260, fill: 'backwards', easing: 'ease-out' });
        if (how === 'drop') { n.querySelectorAll('circle').forEach(c => c.animate([{ opacity: 0, transform: 'translateY(-26px) scale(.4)' }, { opacity: 1, transform: 'translateY(2px) scale(1.12)', offset: 0.7 }, { opacity: 1, transform: 'none' }], { duration: 520, delay, fill: 'backwards', easing: ease })); }
        if (how === 'grow') n.querySelector('rect').animate([{ transform: 'scaleX(0)', opacity: 0.4 }, { transform: 'scaleX(1)', opacity: 1 }], { duration: 700, delay, fill: 'backwards', easing: ease });
        if (how === 'tick') n.querySelectorAll('.tl-dot').forEach((c, j) => c.animate([{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1.3)', offset: 0.6 }, { opacity: 1, transform: 'none' }], { duration: 300, delay: delay + j * 70, fill: 'backwards', easing: 'ease-out' }));
        if (how === 'draw') { const pth = n.querySelector('path'); pth.style.strokeDasharray = '1'; pth.animate([{ strokeDashoffset: 1, opacity: 0.2 }, { strokeDashoffset: 0, opacity: 1 }], { duration: 650, delay, fill: 'backwards', easing: 'ease-in-out' }).onfinish = () => { pth.style.strokeDasharray = ''; }; }
      });
      const now = el.querySelector('.tl-pulse');
      if (now && spec.frames[cur].marks.some(m => (m.k === 'link' && m.to === 0) || (m.k === 'span' && m.to >= 0 && m.from < 0) || (m.k === 'point' && m.at === 0))) now.animate([{ opacity: 0.7, transform: 'scale(.6)' }, { opacity: 0, transform: 'scale(2.1)' }], { duration: 900, delay: 160 + kids.length * 360, easing: 'ease-out' });
    }
    function show(i) {
      const f = spec.frames[i]; if (!f || i === cur) return;
      cur = i; g.innerHTML = f.marks.map(mark).join('');
      svg.setAttribute('aria-label', `Time line: ${f.note}`);
      play();
      el.querySelectorAll('[data-fr]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.fr) === i)));
      el.querySelector('.fr-text').textContent = f.say; el.querySelector('.fr-note').textContent = f.note;
    }
    el.addEventListener('click', e => {
      const t = e.target.closest('[data-fr]'); if (t) { show(Number(t.dataset.fr)); return; }
      if (e.target.closest('[data-tl-replay]')) { play(); return; }
      if (e.target.closest('[data-fr-say]') && EN.audio) EN.audio.speak(spec.frames[cur].say);
    });
    show(0);
    return { show, play };
  }
  const draw = (el, spec) => (spec.kind === 'time' ? time(el, spec) : frames(el, spec));
  EN.anim = { frames, time, draw, mouth, beats, line, MOUTHS };
})(self);
