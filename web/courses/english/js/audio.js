// English course audio. Browser only.
//   listening   the browser's own voices: speak, speakAll (one sentence after another), stop
//   recording   MediaRecorder; takes are kept on this device only (IndexedDB "english")
//   measuring   analyse: where the voice starts and ends, and the silences inside (EN.voiced)
//   checking    transcribe: what a machine heard. The server route /api/speech when sync is on,
//               the browser's own recognition on a computer otherwise. It never gets the text
//               the learner was reading, so it cannot guess from it.
(function (root) {
  'use strict';
  const EN = root.EN, synth = root.speechSynthesis || null;
  const SET_KEY = 'english.set';      // per device, not synced: { accent, voice, rate, check, sfx, haptic, tiles }
  const settings = () => { try { return JSON.parse(localStorage.getItem(SET_KEY)) || {}; } catch (e) { return {}; } };
  const saveSettings = patch => { const s = Object.assign(settings(), patch); try { localStorage.setItem(SET_KEY, JSON.stringify(s)); } catch (e) { /* private mode */ } return s; };
  // Owner's decision (2026-12-23): an Indian English voice by default, because most of his work talk is with Indian colleagues.
  // Applied once on each device, so a later choice in Settings sticks.
  if (!settings().inDefault) saveSettings({ accent: 'in', voice: '', inDefault: 1 });
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------------- listening ---------------- */
  const ACCENT = { uk: 'en-GB', us: 'en-US', in: 'en-IN' };
  let voiceList = [];
  // Novelty and robot voices (macOS ships many) are no model for speech: never offered, never picked.
  const NOVELTY = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|eddy|flo|fred|good news|grandma|grandpa|hysterical|jester|junior|kathy|organ|pipe organ|princess|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox)\b/i;
  const loadVoices = () => { voiceList = synth ? synth.getVoices().filter(v => /^en[-_]/i.test(v.lang) && !NOVELTY.test(v.name)) : []; };
  if (synth) { loadVoices(); if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices); }
  const langOf = v => v.lang.replace('_', '-').toLowerCase();
  const best = lang => { const l = voiceList.filter(v => langOf(v) === lang.toLowerCase()); return l.find(v => /google|natural|enhanced|premium|siri/i.test(v.name)) || l[0] || null; };
  // model: for sound practice only. Never an Indian device voice there: some say v and w the same way,
  // which would make a v/w drill unfair. Everything else follows the chosen accent (Indian by default).
  function pickVoice(model) {
    if (!voiceList.length) loadVoices();
    const s = settings();
    let v = (s.voice && voiceList.find(x => x.voiceURI === s.voice)) || best(ACCENT[s.accent || 'in']);
    if (v && model && langOf(v) === 'en-in') v = null;
    return v || best('en-GB') || best('en-US') || best('en-AU') || (model ? voiceList.find(x => langOf(x) !== 'en-in') : null) || voiceList[0] || null;
  }
  let token = 0, seq = 0;
  function stop() { seq++; token++; if (synth) synth.cancel(); }
  // Resolves true when the text was spoken to the end, false when it was cut off or cannot be spoken.
  function speak(text, opts) {
    opts = opts || {};
    if (!opts.inSeq) seq++;
    return new Promise(resolve => {
      if (!synth || !text) { resolve(false); return; }
      const my = ++token, busy = synth.speaking || synth.pending;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/["*|~]/g, ''));
      const v = pickVoice(opts.model);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
      u.rate = (opts.slow ? 0.7 : 0.95) * (settings().rate || 1);
      let done = false;
      const end = ok => { if (done) return; done = true; clearTimeout(guard); resolve(Boolean(ok) && my === token); };
      const guard = setTimeout(() => end(true), 5000 + text.length * 150);     // some browsers never fire "end"
      u.onend = () => end(true); u.onerror = () => end(false);
      setTimeout(() => { if (my === token) synth.speak(u); else end(false); }, busy ? 80 : 0);   // Chrome drops a speak() right after cancel()
    });
  }
  // opts.onEach(i) before sentence i, onEach(-1) at the end; opts.gap(i) = ms of silence after sentence i (shadowing).
  async function speakAll(list, opts) {
    opts = opts || {};
    const mine = ++seq;
    for (let i = 0; i < list.length; i++) {
      if (mine !== seq) return false;
      if (opts.onEach) opts.onEach(i, 'say');
      const ok = await speak(list[i], Object.assign({}, opts, { inSeq: true }));
      if (!ok || mine !== seq) { if (opts.onEach && mine === seq) opts.onEach(-1); return false; }
      if (opts.gap) { if (opts.onEach) opts.onEach(i, 'you'); await wait(opts.gap(i)); }
    }
    if (mine === seq && opts.onEach) opts.onEach(-1);
    return mine === seq;
  }

  /* ---------------- recording ---------------- */
  const canRecord = Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && root.MediaRecorder);
  const SR = root.SpeechRecognition || root.webkitSpeechRecognition || null;
  const phone = () => matchMedia('(pointer: coarse)').matches;
  const checkOn = () => settings().check !== false;
  const serverReady = () => Boolean(checkOn() && root.EH && root.EH.sync && root.EH.sync.connected() && navigator.onLine);
  let rec = null;
  const mimeFor = () => ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg;codecs=opus'].find(m => { try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; } }) || '';
  // On a computer without sync, the browser's own recognition listens while we record. On a phone the two
  // cannot share the microphone, so there it is the server or nothing.
  function startLive() {
    if (!SR || phone() || serverReady() || !checkOn()) return null;
    try {
      const sr = new SR(); let text = '';
      sr.lang = 'en-GB'; sr.continuous = true; sr.interimResults = false;
      sr.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) text += ' ' + e.results[i][0].transcript; };
      sr.onerror = () => {};
      sr.start();
      return { stop: () => new Promise(res => { const done = () => res(text.trim()); sr.onend = done; try { sr.stop(); } catch (e) { done(); } setTimeout(done, 1800); }) };
    } catch (e) { return null; }
  }
  async function recStart() {
    if (!canRecord) throw new Error('This browser cannot record. Chrome, Edge, Firefox and Safari can.');
    stop();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 } }); }
    catch (e) { throw new Error(e && (e.name === 'NotAllowedError' || e.name === 'SecurityError') ? 'The microphone is blocked. Allow it for this site in the browser settings, then try again.' : 'No microphone was found.'); }
    const type = mimeFor();
    let mr;
    try { mr = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 48000 } : undefined); }
    catch (e) { mr = new MediaRecorder(stream); }
    const chunks = [];
    mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.start(1000);
    rec = { stream, mr, chunks, t0: performance.now(), live: startLive() };
  }
  // Resolves { blob, secs, live: Promise<text> | null }, or null when nothing was being recorded.
  function recStop() {
    return new Promise(resolve => {
      if (!rec) { resolve(null); return; }
      const r = rec; rec = null;
      const secs = (performance.now() - r.t0) / 1000;
      const live = r.live ? r.live.stop() : null;
      const finish = () => { r.stream.getTracks().forEach(t => t.stop()); resolve(r.chunks.length ? { blob: new Blob(r.chunks, { type: (r.mr.mimeType || 'audio/webm').split(';')[0] }), secs, live } : null); };
      r.mr.onstop = finish;
      try { r.mr.stop(); } catch (e) { finish(); }
    });
  }
  function recCancel() { if (!rec) return; const r = rec; rec = null; try { r.mr.stop(); } catch (e) { /* already stopped */ } r.stream.getTracks().forEach(t => t.stop()); if (r.live) r.live.stop(); }

  /* ---------------- takes stay on this device ---------------- */
  // Each learner on this browser has recordings of their own. The owner's store keeps its old name.
  const takesDb = () => { const A = root.EH && root.EH.account, id = A && A.of(); return id && id !== A.OWNER ? `english.${id}` : 'english'; };
  const idb = () => new Promise((res, rej) => { const q = indexedDB.open(takesDb(), 1); q.onupgradeneeded = () => q.result.createObjectStore('takes'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
  const tx = (mode, fn) => idb().then(db => new Promise((res, rej) => { const t = db.transaction('takes', mode), q = fn(t.objectStore('takes')); t.oncomplete = () => { db.close(); res(q && q.result); }; t.onerror = t.onabort = () => { db.close(); rej(t.error); }; }));
  const saveTake = (key, blob, meta) => tx('readwrite', s => s.put({ blob, meta: meta || {}, at: Date.now() }, key)).catch(() => null);
  const loadTake = key => tx('readonly', s => s.get(key)).then(v => v || null).catch(() => null);
  let player = null;
  function stopPlay() { if (player) { player.pause(); URL.revokeObjectURL(player.src); player = null; } }
  function play(blob, onEnd) {
    stopPlay(); stop();
    const p = player = new Audio(URL.createObjectURL(blob));
    p.onended = () => { if (player === p) stopPlay(); if (onEnd) onEnd(); };
    return p.play().then(() => true).catch(() => { if (onEnd) onEnd(); return false; });
  }

  /* ---------------- measuring ---------------- */
  async function analyse(blob) {
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return null;
    const ctx = new AC();
    try {
      const buf = await ctx.decodeAudioData(await blob.arrayBuffer());
      const data = buf.getChannelData(0), hop = Math.round(buf.sampleRate * 0.02), env = new Float32Array(Math.floor(data.length / hop));
      for (let i = 0; i < env.length; i++) { let s = 0; for (let j = i * hop, e = j + hop; j < e; j++) s += data[j] * data[j]; env[i] = Math.sqrt(s / hop); }
      return Object.assign({ secs: buf.duration, buffer: buf }, EN.voiced(env, 0.02) || { silent: true, start: 0, end: 0, speech: 0, pauses: [] });
    } catch (e) { return null; } finally { if (ctx.close) ctx.close().catch(() => {}); }
  }
  // 16 kHz mono WAV: the form every speech model reads, used when the server cannot read the phone's own format.
  async function toWav(buf) {
    const rate = 16000, OC = root.OfflineAudioContext || root.webkitOfflineAudioContext;
    const off = new OC(1, Math.ceil(buf.duration * rate), rate), src = off.createBufferSource();
    src.buffer = buf; src.connect(off.destination); src.start();
    const out = (await off.startRendering()).getChannelData(0), dv = new DataView(new ArrayBuffer(44 + out.length * 2));
    const str = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
    str(0, 'RIFF'); dv.setUint32(4, 36 + out.length * 2, true); str(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, rate, true); dv.setUint32(28, rate * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); str(36, 'data'); dv.setUint32(40, out.length * 2, true);
    for (let i = 0; i < out.length; i++) dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, out[i])) * 32767, true);
    return new Blob([dv], { type: 'audio/wav' });
  }

  /* ---------------- checking ---------------- */
  const b64 = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(blob); });
  const MAX_SEND = 1_300_000;       // bytes; the API takes 2 MB of JSON
  // Returns { text, words: [{ w, start, end }] | null, via } or { text: null, why } when no machine could listen.
  async function transcribe(take, analysis) {
    if (!checkOn()) return { text: null, why: 'The word check is switched off (More, Voice and checks).' };
    if (serverReady()) {
      const send = async blob => (await root.EH.sync.request('speech', { method: 'POST', body: JSON.stringify({ audio: await b64(blob), type: blob.type }) })).json();
      try {
        if (take.blob.size > MAX_SEND) return { text: null, why: 'This recording is too long for the word check. Pace and pauses are still measured.' };
        let out;
        try { out = await send(take.blob); }
        catch (e) {
          if (!(e && e.code === 422 && analysis && analysis.buffer)) throw e;
          const wav = await toWav(analysis.buffer);
          if (wav.size > MAX_SEND) throw e;
          out = await send(wav);
        }
        return { text: out.text || '', words: Array.isArray(out.words) && out.words.length ? out.words : null, via: 'server' };
      } catch (e) {
        const live = take.live ? await take.live : '';
        if (live) return { text: live, words: null, via: 'browser' };
        return { text: null, why: e && e.code === 503 ? 'The word check is not set up on the server yet.' : e && e.code === 429 ? "Today's free allowance for the word check is used up. It is back tomorrow." : 'The word check could not be reached. Pace and pauses are still measured.' };
      }
    }
    const live = take.live ? await take.live : '';
    if (live) return { text: live, words: null, via: 'browser' };
    return { text: null, why: !navigator.onLine ? 'You are offline, so there is no word check. Pace and pauses are still measured.' : 'Turn on sync on the Interview Hunt home page to get the word check on this device.' };
  }

  /* ---------------- the mirror ---------------- */
  let cam = null;
  async function mirrorOn(video) {
    mirrorOff();
    cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 360 } }, audio: false });
    video.srcObject = cam; video.muted = true; video.playsInline = true;
    await video.play().catch(() => {});
  }
  function mirrorOff() { if (cam) cam.getTracks().forEach(t => t.stop()); cam = null; }

  /* ---------------- the answer cue ---------------- */
  // A soft two-note chime for a right answer, one low note for a wrong one. Made here, so no sound file is loaded.
  // Off when Settings says so (sfx: false), and never while the microphone is recording.
  let actx = null;
  function cue(ok) {
    if (settings().sfx === false || rec) return;
    try {
      const AC = root.AudioContext || root.webkitAudioContext; if (!AC) return;
      actx = actx || new AC(); if (actx.state === 'suspended') actx.resume();
      const t0 = actx.currentTime + 0.01;
      const note = (freq, at, len, peak, type) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = type; o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, t0 + at); g.gain.exponentialRampToValueAtTime(peak, t0 + at + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len);
        o.connect(g); g.connect(actx.destination); o.start(t0 + at); o.stop(t0 + at + len + 0.02);
      };
      if (ok) { note(659.25, 0, 0.14, 0.07, 'sine'); note(987.77, 0.09, 0.22, 0.06, 'sine'); }
      else note(207.65, 0, 0.22, 0.07, 'triangle');
    } catch (e) { /* no sound on this device */ }
  }

  EN.audio = {
    cue,
    settings, saveSettings, voices: () => { if (!voiceList.length) loadVoices(); return voiceList; }, pickVoice, canListen: Boolean(synth),
    speak, speakAll, stop, canRecord, recStart, recStop, recCancel, recording: () => Boolean(rec),
    saveTake, loadTake, play, stopPlay, analyse, transcribe, serverReady, mirrorOn, mirrorOff,
  };
})(self);
