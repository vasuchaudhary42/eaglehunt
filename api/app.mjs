// EagleHunt API. Plain Request -> Response, no framework, no host-specific code:
// api/worker.mjs runs it on Cloudflare with Neon; api/test.mjs runs it against a local PostgreSQL.
//
// handle(request, { db, accessKey })
//   db.query(text, params) -> Promise<rows[]>   ($1, $2 ... placeholders)
//   accessKey                                   the one secret every device sends as "Authorization: Bearer <key>"
//
// Routes (design: docs/ECOSYSTEM.md, section 6):
//   GET   /api/health         no key; says whether the key and the database are set up
//   GET   /api/me             the owner's profile
//   PATCH /api/me             { name?, target_date?, daily_goal? }
//   GET   /api/sync?since=    everything the server stored after `since` (ISO time), plus `now` for next time
//   POST  /api/sync           { progress?, notes?, attempts?, practice_rounds?, answers? }
//   GET   /api/export         all data, as one JSON file

const MAX_BODY = 2_000_000;     // bytes
const MAX_ROWS = 5_000;         // per table per request
const OVERLAP = '2 minutes';    // a pull re-reads this much before `since`, so a row committed late is not missed

const COURSE = /^[a-z0-9][a-z0-9-]{0,39}$/;
const UNIT = /^[a-z0-9][a-z0-9._-]{0,119}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const STATUS = ['open', 'started', 'solved'];

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const bad = message => new HttpError(400, message);

const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});

// ---------- field checks ----------
const text = (v, max = 200) => {
  if (v === undefined || v === null) return null;
  if (typeof v !== 'string' || v.length > max) throw bad(`expected text up to ${max} characters`);
  return v;
};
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
const PROFILE_COLS = 'id, name, target_date::text AS target_date, daily_goal, updated_at';

async function ownerId(db) {
  const rows = await db.query('SELECT id FROM profiles WHERE is_owner');
  if (!rows.length) throw new HttpError(503, 'no owner profile: run db/migrations/00001_init.up.sql');
  return rows[0].id;
}

async function getMe(db) {
  const rows = await db.query(`SELECT ${PROFILE_COLS} FROM profiles WHERE is_owner`);
  if (!rows.length) throw new HttpError(503, 'no owner profile: run db/migrations/00001_init.up.sql');
  return rows[0];
}

async function patchMe(db, body) {
  const set = [], params = [];
  if ('name' in body) { const n = text(body.name, 60); if (!n || !n.trim()) throw bad('name cannot be empty'); params.push(n.trim()); set.push(`name = $${params.length}`); }
  if ('target_date' in body) { params.push(day(body.target_date)); set.push(`target_date = $${params.length}::date`); }
  if ('daily_goal' in body) { const g = int(body.daily_goal, 50); if (!g) throw bad('daily_goal must be 1 to 50'); params.push(g); set.push(`daily_goal = $${params.length}`); }
  if (!set.length) throw bad('nothing to change: send name, target_date or daily_goal');
  const rows = await db.query(`UPDATE profiles SET ${set.join(', ')}, updated_at = now() WHERE is_owner RETURNING ${PROFILE_COLS}`, params);
  return rows[0];
}

async function push(db, body) {
  const pid = await ownerId(db);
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

async function pull(db, since, all) {
  const pid = await ownerId(db);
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

// Compare digests, so the time taken says nothing about how much of the key was right.
async function sameKey(given, expected) {
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([given, expected].map(s => crypto.subtle.digest('SHA-256', enc.encode(s))));
  const x = new Uint8Array(a), y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

async function readBody(request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) throw new HttpError(413, 'request too large');
  let body;
  try { body = JSON.parse(raw || '{}'); } catch { throw bad('body is not JSON'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw bad('body must be a JSON object');
  return body;
}

export async function handle(request, { db, accessKey }) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '');
  const m = request.method;
  try {
    if (path === '/api/health' && m === 'GET') {
      const keySet = typeof accessKey === 'string' && accessKey.length >= 16;
      let database = false;
      if (db) { try { await db.query('SELECT 1 FROM profiles WHERE is_owner'); database = true; } catch { database = false; } }
      return json(keySet && database ? 200 : 503, { ok: keySet && database, key_set: keySet, database });
    }
    if (typeof accessKey !== 'string' || accessKey.length < 16) throw new HttpError(503, 'ACCESS_KEY is not set (16 characters or more)');
    if (!db) throw new HttpError(503, 'DATABASE_URL is not set');
    const auth = request.headers.get('authorization') || '';
    const given = auth.startsWith('Bearer ') ? auth.slice(7) : '';
    if (!given || !(await sameKey(given, accessKey))) throw new HttpError(401, 'wrong or missing access key');

    if (path === '/api/me' && m === 'GET') return json(200, await getMe(db));
    if (path === '/api/me' && m === 'PATCH') return json(200, await patchMe(db, await readBody(request)));
    if (path === '/api/sync' && m === 'GET') return json(200, await pull(db, url.searchParams.get('since'), false));
    if (path === '/api/sync' && m === 'POST') return json(200, await push(db, await readBody(request)));
    if (path === '/api/export' && m === 'GET') {
      const [profile, data] = await Promise.all([getMe(db), pull(db, null, true)]);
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
