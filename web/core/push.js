// Interview Hunt daily reminder: one notification at a chosen time, only on days with reviews due.
// The server sends it (api/app.mjs sendReminders); this file subscribes the device. Needs sync.js.
(() => {
  'use strict';
  const SAVED = 'eh.remind';
  const S = self.EH.sync;
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const supported = () => 'serviceWorker' in navigator && 'PushManager' in self && 'Notification' in self;
  const fromB64u = s => { const t = s.replace(/-/g, '+').replace(/_/g, '/'); return Uint8Array.from(atob(t + '==='.slice((t.length + 3) % 4)), c => c.charCodeAt(0)); };
  const same = (a, b) => { if (!a || !b) return false; const x = new Uint8Array(a), y = new Uint8Array(b); return x.length === y.length && x.every((v, i) => v === y[i]); };
  const saved = () => { try { return JSON.parse(localStorage.getItem(SAVED)); } catch (e) { return null; } };

  async function current() {
    if (!supported()) return null;
    const reg = await navigator.serviceWorker.ready;
    return reg.pushManager.getSubscription();
  }

  async function enable(hour) {
    if (!S.connected()) throw new Error('Save this browser online first: the reminder is sent by the server.');
    if (!supported()) throw new Error(isIOS ? 'On iPhone, open Interview Hunt from the Home Screen first.' : 'This browser cannot show reminders.');
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') throw new Error('Notifications are blocked for this site. Allow them in the browser settings, then try again.');
    const { key } = await (await S.request('push/key')).json();
    const appKey = fromB64u(key);
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (sub && !same(sub.options && sub.options.applicationServerKey, appKey)) { await sub.unsubscribe(); sub = null; }   // the server's keys changed
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: appKey });
    const j = sub.toJSON();
    await S.request('push/subscribe', { method: 'POST', body: JSON.stringify({ endpoint: j.endpoint, keys: j.keys, hour, tz_offset: new Date().getTimezoneOffset() }) });
    localStorage.setItem(SAVED, JSON.stringify({ hour }));
  }

  async function disable() {
    const sub = await current();
    if (sub) {
      await S.request('push/unsubscribe', { method: 'POST', body: JSON.stringify({ endpoint: sub.endpoint }) }).catch(() => {});
      await sub.unsubscribe().catch(() => {});
    }
    localStorage.removeItem(SAVED);
  }

  const test = async () => (await S.request('push/test', { method: 'POST' })).json();

  self.EH.reminders = { supported, isIOS, installed, saved, current, enable, disable, test };
})();
