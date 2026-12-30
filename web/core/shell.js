// Shared by home, sign in, your account and the admin page: the theme, the top bar, the MPIN boxes and small helpers.
// Load it after account.js and sync.js.
(() => {
  'use strict';
  const A = self.EH.account, root = document.documentElement;
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  // Names and emails are typed by strangers: they go into a page only through esc().
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const theme = () => read('dsa.theme') || 'light';
  root.dataset.theme = theme();
  const initials = n => (String(n || '').match(/[\p{L}\p{N}]+/gu) || ['?']).slice(0, 2).map(w => [...w][0]).join('').toUpperCase();
  const day = t => (t ? new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: new Date(t).getFullYear() === new Date().getFullYear() ? undefined : 'numeric' }) : 'never');
  const phone = p => (p || '').replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2');
  const why = e => (e && e.code ? e.message : 'No connection. Check your internet and try again.');

  // <header class="deck" data-page="home|users|account"></header>
  function bar() {
    const h = document.querySelector('header.deck[data-page]'); if (!h) return;
    const u = A.user(), at = p => (h.dataset.page === p ? ' aria-current="page"' : '');
    h.innerHTML = `<div class="deck-in"><a class="brand" href="index.html"><span class="mark" aria-hidden="true"></span>Interview Hunt</a>
      <a class="go wide" href="index.html"${at('home')}>Courses</a>${u && u.role === 'admin' ? `<a class="go" id="adminLink" href="admin.html"${at('users')}>Users</a>` : ''}
      <button class="go" type="button" id="theme"></button>
      ${u ? `<a class="go" href="account.html"${at('account')} aria-label="Your account"><span class="av" aria-hidden="true">${esc(initials(u.name))}</span><span class="wide">${esc(u.name.split(' ')[0])}</span></a>` : ''}</div>`;
    const b = document.getElementById('theme'), word = () => { b.textContent = root.dataset.theme === 'dark' ? 'Light' : 'Dark'; b.setAttribute('aria-label', `Switch to ${b.textContent.toLowerCase()} mode`); };
    word(); b.addEventListener('click', () => { const t = root.dataset.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('dsa.theme', JSON.stringify(t)); root.dataset.theme = t; word(); });
  }

  // Fills a <span class="pin"> that holds the real input. full(value) runs when the fourth digit is typed.
  function pin(box, full) {
    const input = box.querySelector('input');
    for (let i = 0; i < 4; i++) box.append(document.createElement('i'));
    const cells = [...box.querySelectorAll('i')]; cells.forEach(c => c.setAttribute('aria-hidden', 'true'));
    const draw = () => cells.forEach((c, i) => { c.textContent = i < input.value.length ? (box.dataset.shown ? input.value[i] : '•') : ''; c.className = i === Math.min(input.value.length, 3) ? 'now' : ''; });
    input.addEventListener('input', () => { const was = input.value; input.value = was.replace(/\D/g, '').slice(0, 4); draw(); if (input.value.length === 4 && full) full(input.value); });
    draw();
    return { draw, clear: () => { input.value = ''; draw(); } };
  }
  self.EH.shell = { esc, read, initials, day, phone, why, bar, pin };
  bar();
})();

// A new version has just replaced the offline copy: show this page again, so that it is not half old and half new.
// Not while somebody is typing.
if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
  let done = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    const typed = [...document.querySelectorAll('input:not([type=hidden]):not([type=checkbox])')].some(i => i.value !== i.defaultValue);
    if (!done && !typed) { done = true; location.reload(); }
  });
}
