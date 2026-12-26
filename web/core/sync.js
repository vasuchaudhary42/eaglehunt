// EagleHunt sync: keeps each device's progress in step with the server (api/app.mjs).
//
// The device is always the main copy: pages save to localStorage as before, and nothing
// waits for the network. This file sends what changed and brings in what other devices
// changed. Which keys it syncs comes from each course's `sync` entry in courses/registry.js.
// Load registry.js before this file. Pages call EH.sync.touched(key) after they save a key.
//
// Rules (docs/ECOSYSTEM.md, section 6):
// - State keys (one record per unit): a unit is sent when it differs from what was last synced;
//   when the server holds a newer change, it replaces the local one.
// - Event keys (a list that only grows): every entry gets an id made from its content, so it is
//   stored once however often it is sent; entries from other devices are added to the list.
// - The very first sync of a device sends its units with time 0, so on a unit both sides have,
//   the server's copy wins and nothing already online is overwritten by a fresh device.
(() => {
  'use strict';
  const KEY = 'eh.key', STATE = 'eh.sync', DIRTY = 'eh.dirty';
  const API = new URL('../api/', document.currentScript.src).href;
  const UNIT = /^[a-z0-9][a-z0-9._-]{0,119}$/, DAY = /^\d{4}-\d{2}-\d{2}$/;

  const read = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const getKey = () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
  // Same text for the same content whatever the key order (the database reorders JSON keys).
  const canon = v => Array.isArray(v) ? `[${v.map(canon).join(',')}]`
    : v && typeof v === 'object' ? `{${Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => `${JSON.stringify(k)}:${canon(v[k])}`).join(',')}}`
    : JSON.stringify(v === undefined ? null : v);

  const COURSES_SYNCED = (self.COURSES || []).filter(c => c.sync);
  const WATCHED = new Set(COURSES_SYNCED.flatMap(c => [...(c.sync.state || []), ...(c.sync.events || [])].map(a => a.key)));

  // ---------- status, for the page to show ----------
  let status = { state: getKey() ? 'idle' : 'off', last: read(STATE, {}).last || null, error: null };
  const listeners = new Set();
  const setStatus = patch => { status = { ...status, ...patch }; listeners.forEach(f => { try { f(status); } catch (e) { /* a page's listener must not stop sync */ } }); };

  class ApiError extends Error { constructor(code, message) { super(message); this.code = code; } }
  async function api(path, opts = {}, key = getKey()) {
    const res = await fetch(API + path, {
      ...opts, cache: 'no-store',
      headers: { authorization: `Bearer ${key}`, ...(opts.body ? { 'content-type': 'application/json' } : {}) },
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new ApiError(res.status, body.error || `HTTP ${res.status}`);
    }
    return res;
  }

  async function eventId(course, table, entry) {
    const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${course}|${table}|${canon(entry)}`)));
    const x = [...bytes.slice(0, 16)].map(b => b.toString(16).padStart(2, '0')).join('');
    return `${x.slice(0, 8)}-${x.slice(8, 12)}-4${x.slice(13, 16)}-${(8 | (parseInt(x[16], 16) & 3)).toString(16)}${x.slice(17, 20)}-${x.slice(20, 32)}`;
  }

  // ---------- one sync: send, then fetch ----------
  async function syncOnce() {
    const st = read(STATE, {});
    st.shadow = st.shadow || {};   // "course/table/unit" -> canon of the unit as last synced
    st.sent = st.sent || {};       // "course/table" -> { eventId: 1 } already on the server
    const first = !st.since, started = Date.now(), dirty = read(DIRTY, {});
    const body = {}, onSent = [];
    const add = (table, row) => { (body[table] = body[table] || []).push(row); };

    for (const c of COURSES_SYNCED) {
      for (const a of c.sync.state || []) {
        const prefix = `${c.id}/${a.table}/`, seen = new Set();
        // A unit that differs without a recorded save here (for example after an app update changed
        // its shape) is sent with time 0, so it can only fill a gap online, never overwrite a newer change.
        const when = first ? 0 : (dirty[a.key] || 0);
        for (const r of a.rows(read(a.key, null))) {
          if (!r || !UNIT.test(r.unit)) continue;
          const id = prefix + r.unit, text = canon(r);
          seen.add(id);
          if (st.shadow[id] !== text) { add(a.table, { course: c.id, ...r, updated_at: when }); onSent.push(() => { st.shadow[id] = text; }); }
        }
        for (const id of Object.keys(st.shadow)) {          // a unit removed on this device
          if (!id.startsWith(prefix) || seen.has(id)) continue;
          const r = a.empty(id.slice(prefix.length));
          add(a.table, { course: c.id, ...r, updated_at: when }); onSent.push(() => { st.shadow[id] = canon(r); });
        }
      }
      for (const a of c.sync.events || []) {
        const sent = st.sent[`${c.id}/${a.table}`] = st.sent[`${c.id}/${a.table}`] || {};
        for (const e of a.list(read(a.key, null))) {
          const r = a.row(e);
          if (!r || !UNIT.test(r.unit) || !DAY.test(r.day)) continue;
          const id = await eventId(c.id, a.table, e);
          if (sent[id]) continue;
          add(a.table, { id, course: c.id, ...r, data: e }); onSent.push(() => { sent[id] = 1; });
        }
      }
    }

    if (Object.keys(body).length) {
      await api('sync', { method: 'POST', body: JSON.stringify(body) });
      onSent.forEach(f => f());
    }

    const got = await (await api(`sync${st.since ? `?since=${encodeURIComponent(st.since)}` : ''}`)).json();
    const now = read(DIRTY, {});
    const busy = k => (now[k] || 0) > started;    // saved again while we were talking to the server: leave it for next time
    const changed = new Set();
    for (const c of COURSES_SYNCED) {
      for (const a of c.sync.state || []) {
        if (busy(a.key)) continue;
        const rows = (got[a.table] || []).filter(r => r.course === c.id);
        if (!rows.length) continue;
        let v = read(a.key, null);
        const local = new Map(a.rows(v).filter(Boolean).map(r => [r.unit, canon(r)]));
        for (const r of rows) {
          const incoming = a.fromServer(r), text = canon(incoming);
          if (local.get(r.unit) !== text) { v = a.apply(v, r.unit, incoming); changed.add(a.key); }
          st.shadow[`${c.id}/${a.table}/${r.unit}`] = text;
        }
        if (changed.has(a.key)) write(a.key, v);
      }
      for (const a of c.sync.events || []) {
        if (busy(a.key)) continue;
        const sent = st.sent[`${c.id}/${a.table}`] = st.sent[`${c.id}/${a.table}`] || {};
        const fresh = (got[a.table] || []).filter(r => r.course === c.id && !sent[r.id]);
        if (!fresh.length) continue;
        fresh.forEach(r => { sent[r.id] = 1; });
        write(a.key, a.add(read(a.key, null), fresh.map(r => r.data)));
        changed.add(a.key);
      }
    }

    st.since = got.now;
    st.last = Date.now();
    write(STATE, st);
    const left = read(DIRTY, {});
    for (const k of Object.keys(left)) if (left[k] <= started) delete left[k];
    write(DIRTY, left);
    if (changed.size) dispatchEvent(new CustomEvent('eh:changed', { detail: { keys: [...changed] } }));
    return { sent: Object.values(body).reduce((n, l) => n + l.length, 0), received: changed.size };
  }

  // ---------- running it: one at a time, across tabs too ----------
  let running = null, again = false, timer = null;
  function now() {
    if (!getKey()) { setStatus({ state: 'off' }); return Promise.resolve(null); }
    if (running) { again = true; return running; }
    setStatus({ state: 'syncing', error: null });
    const job = () => syncOnce();
    running = (navigator.locks ? navigator.locks.request('eh-sync', job) : job())
      .then(r => { setStatus({ state: 'ok', last: Date.now(), error: null }); return r; })
      .catch(e => {
        if (e instanceof ApiError && e.code === 401) setStatus({ state: 'badkey', error: 'The access key was refused. Enter it again.' });
        else if (e instanceof ApiError) setStatus({ state: 'error', error: e.message });
        else setStatus({ state: 'offline', error: 'Offline. Changes are kept on this device and sent later.' });
        return null;
      })
      .finally(() => { running = null; if (again) { again = false; now(); } });
    return running;
  }

  function touched(k) {
    if (!WATCHED.has(k)) return;
    const d = read(DIRTY, {}); d[k] = Date.now(); write(DIRTY, d);
    if (!getKey()) return;
    clearTimeout(timer); timer = setTimeout(now, 3000);
  }

  async function connect(key) {
    key = String(key || '').trim();
    if (key.length < 16) throw new Error('That is not an access key: it is at least 16 characters.');
    try { await api('me', {}, key); }
    catch (e) {
      if (e instanceof ApiError && e.code === 401) throw new Error('That key was refused. Check it and try again.');
      if (e instanceof ApiError) throw new Error(`The server said: ${e.message}`);
      throw new Error('Could not reach the server. Check the connection and try again.');
    }
    try { localStorage.setItem(KEY, key); } catch (e) { throw new Error('This browser does not allow saving the key.'); }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    return now();
  }

  // Forget the key and the sync record; the progress itself stays on the device.
  function disconnect() {
    try { localStorage.removeItem(KEY); localStorage.removeItem(STATE); localStorage.removeItem(DIRTY); } catch (e) { /* nothing to remove */ }
    setStatus({ state: 'off', last: null, error: null });
  }

  async function exportData() {
    const res = await api('export');
    const name = ((res.headers.get('content-disposition') || '').match(/filename="([^"]+)"/) || [])[1] || 'eaglehunt.json';
    const url = URL.createObjectURL(await res.blob());
    const a = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }

  // Progress as one file, for moving it from one address or browser to another without the server.
  function saveFile() {
    const keys = {}; for (const k of WATCHED) { const v = read(k, null); if (v !== null) keys[k] = v; }
    const url = URL.createObjectURL(new Blob([JSON.stringify({ app: 'eaglehunt', v: 1, keys })], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `eaglehunt-progress-${new Date().toISOString().slice(0, 10)}.json` });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }
  // Adds what the file has and this browser does not. A unit in both keeps the copy touched last; nothing is removed.
  function loadFile(text) {
    let f = null; try { f = JSON.parse(text); } catch (e) { /* said below */ }
    if (!f || f.app !== 'eaglehunt' || f.v !== 1 || !f.keys || typeof f.keys !== 'object') throw new Error('This is not an EagleHunt progress file.');
    const last = r => String((r.state && (r.state.l || r.state.d)) || r.first_done || '');
    const changed = []; let n = 0;
    for (const c of COURSES_SYNCED) {
      for (const a of c.sync.state || []) {
        if (!(a.key in f.keys)) continue;
        let v = read(a.key, null), had = 0; const here = new Map(a.rows(v).filter(Boolean).map(r => [r.unit, r]));
        for (const r of a.rows(f.keys[a.key]).filter(Boolean)) {
          const mine = here.get(r.unit);
          if (!UNIT.test(r.unit) || (mine && (canon(mine) === canon(r) || last(mine) >= last(r)))) continue;
          v = a.apply(v, r.unit, r); had++;
        }
        if (had) { if (!write(a.key, v)) throw new Error('This browser has no room to save the progress.'); n += had; changed.push(a.key); }
      }
      for (const a of c.sync.events || []) {
        if (!(a.key in f.keys)) continue;
        const v = read(a.key, null), here = new Set(a.list(v).map(canon)), more = a.list(f.keys[a.key]).filter(e => e && !here.has(canon(e)));
        if (more.length) { if (!write(a.key, a.add(v, more))) throw new Error('This browser has no room to save the progress.'); n += more.length; changed.push(a.key); }
      }
    }
    changed.forEach(touched);
    if (changed.length) dispatchEvent(new CustomEvent('eh:changed', { detail: { keys: changed } }));
    return n;
  }

  // Sync when the page opens, when the network comes back, and when the page is shown again.
  if (getKey()) setTimeout(now, 800);
  addEventListener('online', () => now());
  document.addEventListener('visibilitychange', () => {
    if (!getKey()) return;
    if (document.visibilityState === 'hidden' && Object.keys(read(DIRTY, {})).length) now();
    if (document.visibilityState === 'visible' && Date.now() - (status.last || 0) > 60_000) now();
  });

  self.EH = self.EH || {};
  self.EH.sync = {
    connected: () => Boolean(getKey()),
    status: () => status,
    on: fn => { listeners.add(fn); return () => listeners.delete(fn); },
    now, touched, connect, disconnect, exportData, saveFile, loadFile,
    request: (path, opts) => api(path, opts),   // an authorised call to /api/<path>, for other core files
  };
})();
