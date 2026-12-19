// English course animations. Browser only.
//   frames  a sentence as coloured blocks; blocks slide to their new place when the sentence changes
//   mouth   a front view of the mouth for one sound (lips, teeth, tongue)
//   beats   the parts of a word as beats, the strong one bigger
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

  EN.anim = { frames, mouth, beats, MOUTHS };
})(self);
