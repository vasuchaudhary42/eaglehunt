// Interview Hunt API. Plain Request -> Response, no framework, no host-specific code:
// api/worker.mjs runs it on Cloudflare with Neon; api/test.mjs runs it against a local PostgreSQL.
//
// handle(request, { db, accessKey, push, ai })
//   db.query(text, params) -> Promise<rows[]>   ($1, $2 ... placeholders)
//   accessKey                                   the server's own secret (16 characters or more): MPINs are stored as an HMAC with it
//   push                                        { publicKey, privateJwk, subject, fetch? } for reminders, or null
//   ai                                          { run(model, input) } (Cloudflare Workers AI) for speech to text, or null
//
// Routes (design: docs/ECOSYSTEM.md, section 6):
// Every route except health, register, login, setup and vocab needs a signed-in user: "Authorization: Bearer <session token>".
//   GET   /api/health         says whether the key and the database are set up
//   POST  /api/register       { name, phone, email, mpin } -> { token, user }: anybody may make an account
//   POST  /api/login          { login: phone or email, mpin } -> { token, user }
//   POST  /api/setup          { code, name, phone, email, mpin } -> { token, user }: the owner's account, with the code from db/apply.sh
//   POST  /api/logout         ends this session
//   POST  /api/mpin           { old, mpin }: change the own MPIN; other devices are signed out
//   GET   /api/me             the signed-in user
//   PATCH /api/me             { name?, target_date?, daily_goal? }
//   GET   /api/admin/users?q=&page=       admin only: the users, newest first
//   POST  /api/admin/users                { name, phone, email } -> { user, mpin }: the MPIN is made here and shown once
//   PATCH /api/admin/users/<id>           { name?, phone?, email?, is_active? }
//   POST  /api/admin/users/<id>/mpin      -> { user, mpin }: a new MPIN; the user is signed out everywhere
//   GET   /api/sync?since=    everything the server stored after `since` (ISO time), plus `now` for next time
//   POST  /api/sync           { progress?, notes?, attempts?, practice_rounds?, answers? }
//   GET   /api/vocab?v=       every word of the English vocabulary (vocab_sets, vocab_words), or { version, same } when v is the newest
//   GET   /api/export         all data, as one JSON file
//   GET   /api/push/key       the public key a browser needs to subscribe to reminders
//   POST  /api/push/subscribe { endpoint, keys: { p256dh, auth }, hour, tz_offset }
//   POST  /api/push/unsubscribe { endpoint }
//   POST  /api/push/test      send a test reminder to every subscribed device now
//   POST  /api/speech         { audio: base64 } -> { text, words: [{ w, start, end }], secs }; nothing is stored
// sendReminders({ db, push, now }) runs from the Worker's schedule every 30 minutes.

import { sendPush } from './push.mjs';
import { HttpError, bad, text } from './http.mjs';
import * as accounts from './accounts.mjs';

const MAX_BODY = 2_000_000;     // bytes
const MAX_ROWS = 5_000;         // per table per request
const OVERLAP = '2 minutes';    // a pull re-reads this much before `since`, so a row committed late is not missed

const COURSE = /^[a-z0-9][a-z0-9-]{0,39}$/;
const UNIT = /^[a-z0-9][a-z0-9._-]{0,119}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const STATUS = ['open', 'started', 'solved'];

const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});

// ---------- field checks ----------
const int = (v, max = 1_000_000) => {
  if (v === undefined || v === null) return null;
  if (!Number.isInteger(v) || v < 0 || v > max) throw bad(`expected a whole number from 0 to ${max}`);
  return v;
};
const bool = v => {
  if (v === undefined || v === null) return null;
  if (typeof v !== 'boolean') throw bad('expected true or false');
  return v;
};
const day = (v, required) => {
  if ((v === undefined || v === null) && !required) return null;
  if (typeof v !== 'string' || !DAY.test(v) || Number.isNaN(Date.parse(v))) throw bad('expected a date like 2026-12-15');
  return v;
};
const time = v => {                       // ms since 1970 or an ISO string -> ISO string
  const t = typeof v === 'number' ? v : typeof v === 'string' ? Date.parse(v) : NaN;
  if (!Number.isFinite(t)) throw bad('expected a time (ms or ISO)');
  return new Date(t).toISOString();
};
const obj = (v, max = 20_000) => {
  if (v === undefined || v === null) return {};
  if (typeof v !== 'object' || Array.isArray(v)) throw bad('expected an object');
  if (JSON.stringify(v).length > max) throw bad(`object larger than ${max} characters`);
  return v;
};
const key = r => {
  if (!r || typeof r !== 'object') throw bad('expected an object per row');
  if (typeof r.course !== 'string' || !COURSE.test(r.course)) throw bad('bad course id');
  if (typeof r.unit !== 'string' || !UNIT.test(r.unit)) throw bad('bad unit id');
  return { course: r.course, unit: r.unit };
};

// ---------- the vocabulary: read only, the same for every learner ----------
// PostgreSQL builds the whole answer as one text, so the Worker only passes it on (the free plan allows 10 ms of work).
const VOCAB = `WITH v AS (
    SELECT count(*) || '-' || coalesce(floor(extract(epoch FROM max(updated_at)) * 1000)::bigint, 0) AS version
    FROM (SELECT updated_at FROM vocab_words UNION ALL SELECT updated_at FROM vocab_sets) x)
  SELECT version, CASE WHEN version = $1::text THEN NULL ELSE jsonb_build_object('version', version,
    'sets', (SELECT coalesce(jsonb_agg(jsonb_build_object('id', id, 'list', list, 'name', name, 'why', why) ORDER BY sort, id), '[]') FROM vocab_sets),
    'words', (SELECT coalesce(jsonb_agg(extra || jsonb_strip_nulls(jsonb_build_object('id', id, 'w', word, 'm', meaning, 'ex', examples, 'set', set_id,
      'shelf', shelf, 'topic', topic, 'level', level, 'rank', rank)) ORDER BY sort, id), '[]') FROM vocab_words WHERE is_active))::text END AS body
  FROM v`;
async function vocab(db, have) {
  const rows = await db.query(VOCAB, [String(have || '').slice(0, 60)]).catch(e => { if (e && e.code === '42P01') throw new HttpError(503, 'the words are not in the database yet: run db/apply.sh'); throw e; });
  if (rows[0].body === null) return json(200, { version: rows[0].version, same: true });
  return new Response(rows[0].body, { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
}

// ---------- the tables a device can send ----------
// Latest-state tables: one row per (course, unit); the newer updated_at wins.
const STATE = {
  progress: {
    table: 'unit_progress',
    cols: { status: 'text', first_done: 'date', next_review: 'date', state: 'jsonb' },
    row: r => {
      const status = text(r.status, 20);
      if (!STATUS.includes(status)) throw bad(`status must be one of ${STATUS.join(', ')}`);
      return { ...key(r), status, first_done: day(r.first_done), next_review: day(r.next_review), state: obj(r.state), updated_at: time(r.updated_at) };
    },
  },
  notes: {
    table: 'notes',
    cols: { body: 'text' },
    row: r => ({ ...key(r), body: text(r.body, 20_000) ?? '', updated_at: time(r.updated_at) }),
  },
};
// Event tables: only added to; the device makes the id, so a resend is stored once.
const EVENTS = {
  attempts: {
    cols: { minutes: 'integer', result: 'text', mode: 'text' },
    row: r => ({ minutes: int(r.minutes, 1440), result: text(r.result, 20), mode: text(r.mode, 20) }),
  },
  practice_rounds: {
    cols: { chosen: 'text', method_right: 'boolean', solved: 'boolean', seconds: 'integer' },
    row: r => ({ chosen: text(r.chosen), method_right: bool(r.method_right), solved: bool(r.solved), seconds: int(r.seconds, 86_400) }),
  },
  answers: {
    cols: { kind: 'text', is_right: 'boolean' },
    row: r => ({ kind: text(r.kind, 20), is_right: bool(r.is_right) }),
  },
};
const eventRow = (spec, r) => {
  const k = key(r);
  if (typeof r.id !== 'string' || !UUID.test(r.id)) throw bad('each event needs a uuid id');
  return { id: r.id.toLowerCase(), ...k, day: day(r.day, true), at: time(r.at), ...spec.row(r), data: obj(r.data) };
};

const recordset = cols => Object.entries(cols).map(([c, t]) => `${c} ${t}`).join(', ');

async function upsertState(db, pid, spec, rows) {
  // Keep the newest row per unit: one statement may not update the same row twice.
  const newest = new Map();
  for (const r of rows) {
    const k = `${r.course}/${r.unit}`, had = newest.get(k);
    if (!had || had.updated_at < r.updated_at) newest.set(k, r);
  }
  const names = Object.keys(spec.cols);
  const out = await db.query(
    `INSERT INTO ${spec.table} (profile_id, course, unit, ${names.join(', ')}, updated_at)
     SELECT $1::uuid, r.course, r.unit, ${names.map(n => `r.${n}`).join(', ')}, r.updated_at
     FROM jsonb_to_recordset($2::text::jsonb) AS r(course text, unit text, ${recordset(spec.cols)}, updated_at timestamptz)
     ON CONFLICT (profile_id, course, unit) DO UPDATE SET
       ${names.map(n => `${n} = excluded.${n}`).join(', ')}, updated_at = excluded.updated_at, changed_at = now()
     WHERE ${spec.table}.updated_at < excluded.updated_at
     RETURNING 1`,
    [pid, JSON.stringify([...newest.values()])],
  );
  return out.length;
}

async function insertEvents(db, pid, table, spec, rows) {
  const names = Object.keys(spec.cols);
  const out = await db.query(
    `INSERT INTO ${table} (id, profile_id, course, unit, day, at, ${names.join(', ')}, data)
     SELECT r.id, $1::uuid, r.course, r.unit, r.day, r.at, ${names.map(n => `r.${n}`).join(', ')}, coalesce(r.data, '{}')
     FROM jsonb_to_recordset($2::text::jsonb) AS r(id uuid, course text, unit text, day date, at timestamptz, ${recordset(spec.cols)}, data jsonb)
     ON CONFLICT (id) DO NOTHING
     RETURNING 1`,
    [pid, JSON.stringify(rows)],
  );
  return out.length;
}

// ---------- routes ----------
const PROFILE_COLS = 'id, name, email, phone, role, target_date::text AS target_date, daily_goal, updated_at';

async function patchMe(db, pid, body) {
  const set = [], params = [pid];
  if ('name' in body) { const n = text(body.name, 60); if (!n || !n.trim()) throw bad('name cannot be empty'); params.push(n.trim()); set.push(`name = $${params.length}`); }
  if ('target_date' in body) { params.push(day(body.target_date)); set.push(`target_date = $${params.length}::date`); }
  if ('daily_goal' in body) { const g = int(body.daily_goal, 50); if (!g) throw bad('daily_goal must be 1 to 50'); params.push(g); set.push(`daily_goal = $${params.length}`); }
  if (!set.length) throw bad('nothing to change: send name, target_date or daily_goal');
  const rows = await db.query(`UPDATE profiles SET ${set.join(', ')}, updated_at = now() WHERE id = $1 RETURNING ${PROFILE_COLS}`, params);
  return rows[0];
}

async function pushSync(db, pid, body) {
  const known = [...Object.keys(STATE), ...Object.keys(EVENTS)];
  const unknown = Object.keys(body).filter(k => !known.includes(k));
  if (unknown.length) throw bad(`unknown keys: ${unknown.join(', ')}`);
  // Check everything before writing anything.
  const batches = [];
  for (const [name, spec] of Object.entries(STATE)) {
    const list = body[name] ?? [];
    if (!Array.isArray(list) || list.length > MAX_ROWS) throw bad(`${name} must be a list of at most ${MAX_ROWS}`);
    if (list.length) batches.push([name, () => upsertState(db, pid, spec, list.map(spec.row))]);
  }
  for (const [name, spec] of Object.entries(EVENTS)) {
    const list = body[name] ?? [];
    if (!Array.isArray(list) || list.length > MAX_ROWS) throw bad(`${name} must be a list of at most ${MAX_ROWS}`);
    if (list.length) { const rows = list.map(r => eventRow(spec, r)); batches.push([name, () => insertEvents(db, pid, name, spec, rows)]); }
  }
  // Each table is written on its own; every write is safe to repeat, so a device that
  // loses the answer just sends the same changes again.
  const stored = {};
  for (const [name, run] of batches) stored[name] = await run();
  return { stored };
}

async function pullSync(db, pid, since, all) {
  let from = '1970-01-01T00:00:00Z';
  if (!all && since) from = time(since);
  const [{ now }] = await db.query('SELECT now() AS now');
  const q = (table, cols) => db.query(
    `SELECT ${cols} FROM ${table} WHERE profile_id = $1 AND changed_at > $2::timestamptz - interval '${all ? '0' : OVERLAP}' ORDER BY changed_at`,
    [pid, from],
  );
  const base = 'course, unit';
  const ev = cols => `id, ${base}, day::text AS day, at, ${cols}, data`;
  const [progress, notes, attempts, practice_rounds, answers] = await Promise.all([
    q('unit_progress', `${base}, status, first_done::text AS first_done, next_review::text AS next_review, state, updated_at`),
    q('notes', `${base}, body, updated_at`),
    q('attempts', ev(Object.keys(EVENTS.attempts.cols).join(', '))),
    q('practice_rounds', ev(Object.keys(EVENTS.practice_rounds.cols).join(', '))),
    q('answers', ev(Object.keys(EVENTS.answers.cols).join(', '))),
  ]);
  return { now: new Date(now).toISOString(), progress, notes, attempts, practice_rounds, answers };
}

async function readBody(request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) throw new HttpError(413, 'request too large');
  let body;
  try { body = JSON.parse(raw || '{}'); } catch { throw bad('body is not JSON'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw bad('body must be a JSON object');
  return body;
}

// ---------- speech to text ----------
// The English course asks "did a machine understand me?". The recording is turned into text and sent
// back; it is not stored here. The model is never given the text the learner was reading.
// Free plan: 10,000 units a day, about 47 a minute of audio; over that the model refuses and we answer 429.
const SPEECH_MODEL = '@cf/openai/whisper-large-v3-turbo';
async function speech(ai, body) {
  const audio = body.audio;
  if (typeof audio !== 'string' || audio.length < 400 || !/^[A-Za-z0-9+/]+={0,2}$/.test(audio)) throw bad('audio must be a recording as base64');
  let out;
  try { out = await ai.run(SPEECH_MODEL, { audio, language: 'en' }); }
  catch (e) {
    const msg = String((e && e.message) || e);
    console.error('speech', msg);
    if (/neuron|allocation|quota|rate limit|429|4006/i.test(msg)) throw new HttpError(429, 'the free daily allowance for speech is used up');
    throw new HttpError(422, 'the recording could not be read');
  }
  const words = [];
  for (const seg of (out && out.segments) || []) for (const w of seg.words || []) {
    const word = String(w.word ?? '').trim();
    if (word && Number.isFinite(w.start) && Number.isFinite(w.end)) words.push({ w: word, start: w.start, end: w.end });
  }
  const secs = out && out.transcription_info && out.transcription_info.duration;
  return { text: String((out && out.text) ?? '').trim(), words, secs: Number.isFinite(secs) ? secs : null };
}

// ---------- reminders ----------
const GONE = [404, 410];   // the browser dropped the subscription
const pushReady = push => Boolean(push && push.publicKey && push.privateJwk && push.subject);

async function subscribe(db, pid, body) {
  const endpoint = text(body.endpoint, 1000);
  if (!endpoint || !/^https:\/\//.test(endpoint)) throw bad('endpoint must be an https URL');
  const keys = body.keys || {};
  const p256dh = text(keys.p256dh, 200), auth = text(keys.auth, 100);
  if (!p256dh || !auth) throw bad('keys.p256dh and keys.auth are needed');
  const hour = int(body.hour, 23);
  if (hour === null) throw bad('hour must be 0 to 23');
  if (!Number.isInteger(body.tz_offset) || Math.abs(body.tz_offset) > 840) throw bad('tz_offset must be minutes, -840 to 840');
  await db.query(
    `INSERT INTO push_subscriptions (endpoint, profile_id, p256dh, auth, hour, tz_offset) VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (endpoint) DO UPDATE SET profile_id = excluded.profile_id, p256dh = excluded.p256dh, auth = excluded.auth, hour = excluded.hour,
       tz_offset = excluded.tz_offset, last_sent = NULL, updated_at = now()`,
    [endpoint, pid, p256dh, auth, hour, body.tz_offset],
  );
  return { ok: true, hour };
}

// The device's local date and time for a subscription.
const localNow = (now, tzOffset) => { const d = new Date(now.getTime() - tzOffset * 60_000); return { day: d.toISOString().slice(0, 10), hour: d.getUTCHours(), minute: d.getUTCMinutes() }; };

// Reviews due by a local date. Older records have no next_review: they are due 7 days after solving.
async function dueByCourse(db, pid, day) {
  return db.query(
    `SELECT course, count(*)::int AS n FROM unit_progress
     WHERE profile_id = $1 AND status = 'solved'
       AND coalesce(next_review, CASE WHEN coalesce((state->>'r')::boolean, false) OR state ? 'n' OR first_done IS NULL THEN NULL ELSE first_done + 7 END) <= $2::date
     GROUP BY course ORDER BY n DESC`,
    [pid, day],
  );
}

const reminderText = due => {
  const n = due.reduce((t, r) => t + r.n, 0);
  return { title: 'Interview Hunt', body: `${n} review${n === 1 ? '' : 's'} due today. A few minutes now keeps your streak going.`, url: `courses/${due[0].course}/index.html#today` };
};

async function deliver(db, push, sub, message) {
  const status = await sendPush(sub, message, push, push.fetch || fetch).catch(() => 0);
  if (GONE.includes(status)) await db.query('DELETE FROM push_subscriptions WHERE endpoint = $1', [sub.endpoint]);
  return status >= 200 && status < 300;
}

export async function sendReminders({ db, push, now = new Date() }) {
  if (!db || !pushReady(push)) return { checked: 0, sent: 0 };
  const subs = await db.query('SELECT endpoint, profile_id, p256dh, auth, hour, tz_offset, last_sent::text AS last_sent FROM push_subscriptions WHERE profile_id IN (SELECT id FROM profiles WHERE is_active)');
  let checked = 0, sent = 0;
  for (const sub of subs) {
    const local = localNow(now, sub.tz_offset);
    if (local.hour !== sub.hour || local.minute >= 30 || sub.last_sent === local.day) continue;
    checked++;
    await db.query('UPDATE push_subscriptions SET last_sent = $2::date WHERE endpoint = $1', [sub.endpoint, local.day]);
    const due = await dueByCourse(db, sub.profile_id, local.day);
    if (due.length && await deliver(db, push, sub, reminderText(due))) sent++;
  }
  return { checked, sent };
}

async function pushTest(db, pid, push) {
  const subs = await db.query('SELECT endpoint, p256dh, auth, tz_offset FROM push_subscriptions WHERE profile_id = $1', [pid]);
  if (!subs.length) throw bad('no device has reminders on');
  let sent = 0;
  for (const sub of subs) {
    const due = await dueByCourse(db, pid, localNow(new Date(), sub.tz_offset).day);
    const n = due.reduce((t, r) => t + r.n, 0);
    const message = { title: 'Interview Hunt (test)', body: `Reminders work. ${n} review${n === 1 ? '' : 's'} due today.`, url: due.length ? `courses/${due[0].course}/index.html#today` : '' };
    if (await deliver(db, push, sub, message)) sent++;
  }
  return { devices: subs.length, sent };
}

// A copy of the site on the owner's own computer (npm run dev:hot, with no database of its own) saves to the live API.
// Only localhost pages may read the answers, and they too need a signed-in user.
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/;
export async function handle(request, env) {
  const origin = request.headers.get('origin') || '', local = LOCAL.test(origin);
  const cors = { 'access-control-allow-origin': origin, vary: 'origin' };
  if (request.method === 'OPTIONS' && local) return new Response(null, { status: 204, headers: { ...cors, 'access-control-allow-methods': 'GET, POST, PATCH', 'access-control-allow-headers': 'authorization, content-type', 'access-control-max-age': '86400' } });
  const res = await answer(request, env);
  if (local) for (const [k, v] of Object.entries(cors)) res.headers.set(k, v);
  return res;
}
// Pages of other websites are refused, so that nobody can build a copy of the sign-in page that works against this API.
const ownPage = request => {
  const origin = request.headers.get('origin');
  return !origin || LOCAL.test(origin) || origin === new URL(request.url).origin;
};
async function answer(request, { db, accessKey, push = null, ai = null }) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '');
  const m = request.method;
  try {
    const keySet = typeof accessKey === 'string' && accessKey.length >= 16;
    if (path === '/api/health' && m === 'GET') {
      let database = false;
      if (db) { try { await db.query('SELECT 1 FROM sessions LIMIT 1'); database = true; } catch { database = false; } }
      const ok = database && keySet; return json(ok ? 200 : 503, { ok, key_set: keySet, database });
    }
    if (!ownPage(request)) throw new HttpError(403, 'not from this site');
    if (!db) throw new HttpError(503, 'DATABASE_URL is not set');
    if (path === '/api/vocab' && m === 'GET') return await vocab(db, url.searchParams.get('v'));
    if (!keySet) throw new HttpError(503, 'ACCESS_KEY is not set (16 characters or more)');

    // Without a session: the ways to get one.
    const ip = request.headers.get('cf-connecting-ip') || 'local';
    if (path === '/api/register' && m === 'POST') return json(201, await accounts.register(db, accessKey, await readBody(request), ip));
    if (path === '/api/login' && m === 'POST') return json(200, await accounts.login(db, accessKey, await readBody(request), ip));
    if (path === '/api/setup' && m === 'POST') return json(200, await accounts.setup(db, accessKey, await readBody(request), ip));

    const auth = request.headers.get('authorization') || '';
    const { user, hash } = await accounts.whoIs(db, auth.startsWith('Bearer ') ? auth.slice(7) : ''), pid = user.id;
    if (path === '/api/logout' && m === 'POST') { await accounts.logout(db, hash); return json(200, { ok: true }); }
    if (path === '/api/mpin' && m === 'POST') return json(200, await accounts.changeMpin(db, accessKey, user, hash, await readBody(request)));
    if (path === '/api/sessions' && m === 'GET') return json(200, { sessions: await accounts.listSessions(db, user, hash) });
    const [, ses] = path.match(/^\/api\/sessions\/([0-9a-f]{16})\/end$/) || [];
    if (ses && m === 'POST') return json(200, await accounts.endSession(db, user, ses));
    if (path === '/api/me' && m === 'GET') return json(200, user);
    if (path === '/api/me' && m === 'PATCH') return json(200, await patchMe(db, pid, await readBody(request)));

    if (path === '/api/admin' || path.startsWith('/api/admin/')) {
      if (user.role !== 'admin') throw new HttpError(403, 'Only the admin can do this.');
      if (path === '/api/admin/users' && m === 'GET') return json(200, await accounts.listUsers(db, url.searchParams));
      if (path === '/api/admin/users' && m === 'POST') return json(201, await accounts.addUser(db, accessKey, await readBody(request)));
      const [, id, mpin] = path.match(/^\/api\/admin\/users\/([0-9a-f-]{36})(\/mpin)?$/i) || [];
      if (id && UUID.test(id)) {
        if (!mpin && m === 'GET') return json(200, await accounts.getUser(db, id.toLowerCase()));
        if (!mpin && m === 'PATCH') return json(200, await accounts.editUser(db, user, id.toLowerCase(), await readBody(request)));
        if (mpin && m === 'POST') return json(200, await accounts.resetMpin(db, accessKey, user, id.toLowerCase()));
      }
      throw new HttpError(404, 'no such route');
    }

    if (path === '/api/sync' && m === 'GET') return json(200, await pullSync(db, pid, url.searchParams.get('since'), false));
    if (path === '/api/sync' && m === 'POST') return json(200, await pushSync(db, pid, await readBody(request)));
    if (path.startsWith('/api/push/')) {
      if (!pushReady(push)) throw new HttpError(503, 'reminders are not set up on the server (run tools/setup-push.mjs)');
      if (path === '/api/push/key' && m === 'GET') return json(200, { key: push.publicKey });
      if (path === '/api/push/subscribe' && m === 'POST') return json(200, await subscribe(db, pid, await readBody(request)));
      if (path === '/api/push/unsubscribe' && m === 'POST') {
        const body = await readBody(request);
        await db.query('DELETE FROM push_subscriptions WHERE endpoint = $1 AND profile_id = $2', [text(body.endpoint, 1000), pid]);
        return json(200, { ok: true });
      }
      if (path === '/api/push/test' && m === 'POST') return json(200, await pushTest(db, pid, push));
    }
    if (path === '/api/speech' && m === 'POST') {
      if (!ai || typeof ai.run !== 'function') throw new HttpError(503, 'the speech check is not set up on the server');
      return json(200, await speech(ai, await readBody(request)));
    }
    if (path === '/api/export' && m === 'GET') {
      const profile = user, data = await pullSync(db, pid, null, true);
      return new Response(JSON.stringify({ exported_at: data.now, profile, ...data }, null, 1), {
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'no-store',
          'content-disposition': `attachment; filename="eaglehunt-${data.now.slice(0, 10)}.json"`,
        },
      });
    }
    throw new HttpError(404, 'no such route');
  } catch (e) {
    if (e instanceof HttpError) return json(e.status, { error: e.message });
    console.error('api error', e);
    return json(500, { error: 'server error' });
  }
}

// From the Worker's schedule: signed-out sessions and old counts of tries are removed.
export const cleanUp = accounts.cleanUp;
