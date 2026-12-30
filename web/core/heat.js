// The activity calendar, as on LeetCode: one square a day, a block for each month, darker = more done. Used by the Progress pages.
// EH.heat(box, [{ d: 'YYYY-MM-DD' }, ...], ['problem', 'problems']) draws it and fits the months to the width.
(() => {
  'use strict';
  const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const level = n => (!n ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 7 ? 3 : 4);
  const many = (n, w) => `${n} ${n === 1 ? w[0] : w[1]}`;
  const watched = new WeakMap();
  function draw(box, hist, word) {
    const per = {}; hist.forEach(e => { if (e && e.d) per[e.d] = (per[e.d] || 0) + 1; });
    const now = new Date(); now.setHours(12, 0, 0, 0);
    // The last twelve calendar months, each a block of its own; on a narrow screen as many as fit.
    const all = Array.from({ length: 12 }, (_, i) => { const f = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1, 12), end = i === 11 ? now.getDate() : new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate(); return { f, end, cols: Math.ceil((f.getDay() + end) / 7) }; });
    const pad = getComputedStyle(box), width = (box.clientWidth || 340) - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight), GAP = 8;
    let show = all, pitch = 0;
    for (let n = 12; n > 2; n--) { show = all.slice(-n); pitch = Math.floor((width - (n - 1) * GAP) / show.reduce((c, m) => c + m.cols, 0)); if (pitch >= 12) break; }
    pitch = Math.max(12, Math.min(16, pitch));
    let total = 0, active = 0, best = 0, run = 0;
    for (let d = all[0].f; d <= now; d = plus(d, 1)) { const n = per[key(d)] || 0; total += n; if (n) { active++; run++; best = Math.max(best, run); } else if (key(d) !== key(now)) run = 0; }
    const blocks = show.map(m => `<div class="heatb"><div class="heatc">${Array.from({ length: m.end }, (_, i) => { const d = plus(m.f, i), n = per[key(d)] || 0; return `<i class="h${level(n)}"${i ? '' : ` style="grid-row:${m.f.getDay() + 1}"`} data-t="${n ? many(n, word) : 'Nothing'} on ${d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}"></i>`; }).join('')}</div><span>${m.f.toLocaleDateString(undefined, { month: 'short' })}</span></div>`).join('');
    box.classList.add('heat');
    box.innerHTML = `<div class="heath"><p><b>${total}</b> ${total === 1 ? word[0] : word[1]} in the past year</p><p>Active days <b>${active}</b></p><p>Max streak <b>${best}</b></p><p>Current streak <b>${run}</b></p></div>
      <div class="heatg" style="--c:${pitch - 3}px" role="img" aria-label="${many(total, word)} in the past year, on ${many(active, ['day', 'days'])}. Max streak ${many(best, ['day', 'days'])}.">${blocks}</div>
      <div class="heatl"><span class="heatt" aria-hidden="true"></span><span>Less</span><i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i><span>More</span></div>`;
  }
  self.EH = self.EH || {};
  self.EH.heat = (box, hist, word) => {
    draw(box, hist, word);
    const was = watched.get(box); if (was) { was.hist = hist; was.word = word; return; }
    const me = { hist, word, w: box.clientWidth }; watched.set(box, me);
    const tell = e => { const t = e.target.closest('[data-t]'), out = box.querySelector('.heatt'); if (out) out.textContent = t ? t.dataset.t : ''; };
    box.addEventListener('pointerover', tell); box.addEventListener('click', tell); box.addEventListener('pointerleave', () => { const o = box.querySelector('.heatt'); if (o) o.textContent = ''; });
    if (self.ResizeObserver) new ResizeObserver(() => { if (box.clientWidth && Math.abs(box.clientWidth - me.w) > 6) { me.w = box.clientWidth; draw(box, me.hist, me.word); } }).observe(box);
  };
})();
