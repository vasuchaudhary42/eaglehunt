// Interview Hunt account: who is signed in on this browser, and whose study data is stored in it.
// Load it before sync.js, on every page. Pages keep reading and writing localStorage as before.
//
// - eh.token  the session token (the server keeps only its fingerprint); eh.user { id, name, role } for the page to show.
// - eh.of     the id of the learner whose data is in this browser. When another learner signs in, the data of the first
//             one is set aside under eh.park.<id>/ and comes back when they sign in again. So nobody sees or sends
//             another learner's progress, and nothing that was not sent yet is lost.
(() => {
  'use strict';
  const TOKEN = 'eh.token', USER = 'eh.user', OF = 'eh.of', PARK = 'eh.park.';
  const OWNER = '00000000-0000-4000-8000-000000000001';     // the one learner from the time before accounts
  const DATA = /^(dsa|python|english|lab|sw|ps|tp)\.|^eh\.(sync|dirty|remind)$/, OWN_SETTING = new Set(['dsa.theme']);
  const HERE = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const ROOT = new URL('../', document.currentScript.src).href;
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => localStorage.setItem(k, v);
  const json = k => { try { return JSON.parse(get(k)); } catch (e) { return null; } };
  const keys = () => { const out = []; try { for (let i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } catch (e) { /* no storage */ } return out; };
  const dataKeys = () => keys().filter(k => DATA.test(k) && !OWN_SETTING.has(k));

  // Whose data is here? A browser that synced before accounts existed holds the owner's.
  const of = () => get(OF) || (json('eh.sync') && json('eh.sync').since ? OWNER : null);
  // One key at a time, the old one removed first, so that moving needs no extra room.
  const move = (from, to) => { const v = get(from); localStorage.removeItem(from); try { set(to, v); } catch (e) { set(from, v); throw e; } };
  const park = id => dataKeys().forEach(k => move(k, `${PARK}${id}/${k}`));
  const unpark = id => { const p = `${PARK}${id}/`; keys().filter(k => k.startsWith(p)).forEach(k => { if (get(k.slice(p.length)) === null) move(k, k.slice(p.length)); }); };

  function signedIn({ token, user }) {
    const had = of();
    if (had && had !== user.id) park(had);
    unpark(user.id);
    set(OF, user.id);
    set(USER, JSON.stringify({ id: user.id, name: user.name, role: user.role }));
    set(TOKEN, token);
  }
  // sent: everything reached the server, so this browser can forget it. Otherwise it is set aside for the next sign-in.
  function signedOut(sent) {
    const id = of();
    if (sent) dataKeys().forEach(k => localStorage.removeItem(k)); else if (id) park(id);
    [TOKEN, USER, OF].forEach(k => localStorage.removeItem(k));
  }

  const signInUrl = () => { const next = location.href.startsWith(ROOT) ? location.href.slice(ROOT.length) : ''; return `${ROOT}login.html${next && !/^(index\.html)?$/.test(next) ? `?next=${encodeURIComponent(next)}` : ''}`; };
  const toSignIn = () => location.replace(signInUrl());

  self.EH = self.EH || {};
  self.EH.account = {
    OWNER, HERE, ROOT, signInUrl, toSignIn, signedIn, signedOut,
    token: () => get(TOKEN), of,
    user: () => (get(TOKEN) ? json(USER) : null),
    rename: name => { const u = json(USER); if (u) set(USER, JSON.stringify({ ...u, name })); },
    expired: () => localStorage.removeItem(TOKEN),          // the data stays: the same learner goes on after signing in again
  };
  // Another tab signed out or signed in as somebody else: this page still holds the first learner's data in memory.
  addEventListener('storage', e => { if (e.key === OF || e.key === null) location.reload(); });
  // The live site needs a signed-in learner, so that all progress is saved in the database. A page that is already
  // signed in works offline. On a local copy sync.js decides, because it may have no database at all.
  if (!HERE && !get(TOKEN) && !document.documentElement.hasAttribute('data-open')) toSignIn();
})();
