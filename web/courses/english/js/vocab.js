// The words of the course come from the database (GET /api/vocab); none are written in the app. This file keeps the last
// copy on the device, so the page opens at once and works offline, and asks for a newer one in the background.
(() => {
  'use strict';
  const EN = self.EN, BOX = 'eh-data', KEY = 'english-vocab.json';     // sw.js never deletes the cache 'eh-data'
  let version = '';
  const box = () => (self.caches ? caches.open(BOX) : Promise.reject(new Error('no cache')));
  const use = d => { EN.VOCAB = EN.setVocab(d); version = d.version; };
  EN.VOCAB = [];
  EN.vocab = {
    error: '',
    // The copy on this device. Resolves in any case.
    open: () => box().then(c => c.match(KEY)).then(r => (r ? r.json() : null)).then(d => { if (d && d.words && d.words.length) use(d); }).catch(() => {}),
    // Asks the server. Resolves true when the words changed.
    refresh: () => EH.sync.read(`vocab?v=${encodeURIComponent(version)}`).then(async r => {
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`);
      EN.vocab.error = '';
      if (d.same) return false;
      if (!Array.isArray(d.words) || !d.words.length) throw new Error('the server sent no words');
      use(d);
      await box().then(c => c.put(KEY, new Response(JSON.stringify(d), { headers: { 'content-type': 'application/json' } }))).catch(() => {});
      return true;
    }).catch(e => { EN.vocab.error = navigator.onLine === false ? 'You are offline.' : e instanceof TypeError ? 'The server did not answer.' : `${EN.cap(e.message)}.`; return false; }),
  };
})();
