// API test against a LOCAL PostgreSQL. It empties the tables, so it refuses any other host.
//   TEST_DATABASE_URL=postgres://user@127.0.0.1:5432/eaglehunt_test node api/test.mjs
// The database needs db/migrations/00001_init.up.sql applied first.
import postgres from 'postgres';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { handle } from './app.mjs';

const url = process.env.TEST_DATABASE_URL;
if (!url) { console.error('Set TEST_DATABASE_URL to a local test database.'); process.exit(2); }
const host = new URL(url).hostname;
if (!['127.0.0.1', 'localhost', '::1', '[::1]'].includes(host)) { console.error(`Refusing ${host}: this test empties tables. Use a local database.`); process.exit(2); }

const sql = postgres(url, { onnotice: () => {} });
const db = { query: (text, params) => sql.unsafe(text, params ?? []) };
const KEY = 'test-key-0123456789abcdef';
const BASE = 'https://eaglehunt.test';

const call = async (method, path, { body, key = KEY, raw } = {}) => {
  const headers = {};
  if (key) headers.authorization = `Bearer ${key}`;
  if (body !== undefined || raw !== undefined) headers['content-type'] = 'application/json';
  const res = await handle(new Request(BASE + path, { method, headers, body: raw ?? (body === undefined ? undefined : JSON.stringify(body)) }), { db, accessKey: KEY });
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : null, headers: res.headers };
};

let passed = 0;
const test = async (name, fn) => {
  try { await fn(); passed++; console.log(`  ok  ${name}`); }
  catch (e) { console.error(`FAIL  ${name}\n${e.stack}`); process.exitCode = 1; }
};

await sql`TRUNCATE unit_progress, notes, attempts, practice_rounds, answers`;
await sql`UPDATE profiles SET name = 'Me', target_date = NULL, daily_goal = 3 WHERE is_owner`;

await test('health needs no key and reports set-up', async () => {
  const r = await call('GET', '/api/health', { key: null });
  assert.equal(r.status, 200); assert.deepEqual(r.body, { ok: true, key_set: true, database: true });
  const none = await handle(new Request(BASE + '/api/health'), { db, accessKey: '' });
  assert.equal(none.status, 503);
});

await test('every other route needs the key', async () => {
  assert.equal((await call('GET', '/api/me', { key: null })).status, 401);
  assert.equal((await call('GET', '/api/me', { key: 'wrong-key-0123456789abcdef' })).status, 401);
  assert.equal((await call('GET', '/api/sync', { key: KEY.slice(0, -1) })).status, 401);
  const unset = await handle(new Request(BASE + '/api/me', { headers: { authorization: 'Bearer x' } }), { db, accessKey: undefined });
  assert.equal(unset.status, 503);
});

await test('profile: read and change', async () => {
  const me = await call('GET', '/api/me');
  assert.equal(me.status, 200); assert.equal(me.body.name, 'Me'); assert.equal(me.body.daily_goal, 3);
  const p = await call('PATCH', '/api/me', { body: { name: ' Vasu ', target_date: '2027-03-01', daily_goal: 4 } });
  assert.equal(p.status, 200); assert.equal(p.body.name, 'Vasu'); assert.equal(p.body.target_date, '2027-03-01'); assert.equal(p.body.daily_goal, 4);
  assert.equal((await call('PATCH', '/api/me', { body: { daily_goal: 0 } })).status, 400);
  assert.equal((await call('PATCH', '/api/me', { body: { name: '' } })).status, 400);
  assert.equal((await call('PATCH', '/api/me', { body: {} })).status, 400);
  assert.equal((await call('PATCH', '/api/me', { body: { target_date: null } })).body.target_date, null);
});

const t0 = Date.parse('2026-12-15T10:00:00Z');
const prog = (unit, status, at, extra = {}) => ({ course: 'dsa', unit, status, updated_at: at, state: { s: status === 'solved' }, ...extra });

await test('progress: stored, newer wins, older ignored', async () => {
  let r = await call('POST', '/api/sync', { body: { progress: [prog('two-sum', 'solved', t0, { first_done: '2026-12-15' }), prog('3sum', 'started', t0)] } });
  assert.equal(r.status, 200); assert.deepEqual(r.body.stored, { progress: 2 });
  r = await call('POST', '/api/sync', { body: { progress: [prog('two-sum', 'open', t0 - 1000)] } });   // older: ignored
  assert.equal(r.body.stored.progress, 0);
  r = await call('POST', '/api/sync', { body: { progress: [prog('3sum', 'solved', new Date(t0 + 1000).toISOString())] } });   // newer: wins
  assert.equal(r.body.stored.progress, 1);
  const rows = await sql`SELECT unit, status, first_done::text AS first_done FROM unit_progress ORDER BY unit`;
  assert.deepEqual(rows.map(x => [x.unit, x.status, x.first_done]), [['3sum', 'solved', null], ['two-sum', 'solved', '2026-12-15']]);
});

await test('progress: the same unit twice in one request keeps the newest', async () => {
  const r = await call('POST', '/api/sync', { body: { progress: [prog('valid-anagram', 'solved', t0 + 5000), prog('valid-anagram', 'started', t0)] } });
  assert.equal(r.status, 200); assert.equal(r.body.stored.progress, 1);
  const [row] = await sql`SELECT status FROM unit_progress WHERE unit = 'valid-anagram'`;
  assert.equal(row.status, 'solved');
});

const ev = (extra = {}) => ({ id: randomUUID(), course: 'dsa', unit: 'two-sum', day: '2026-12-15', at: t0, ...extra });

await test('events: stored once even when sent twice', async () => {
  const a = ev({ minutes: 18, result: 'alone', mode: 'learn' });
  const round = ev({ chosen: 'hash', method_right: true, solved: true, seconds: 900 });
  const ans = ev({ kind: 'predict', is_right: false, data: { q: 2 } });
  const body = { attempts: [a, a], practice_rounds: [round], answers: [ans] };
  let r = await call('POST', '/api/sync', { body });
  assert.equal(r.status, 200); assert.deepEqual(r.body.stored, { attempts: 1, practice_rounds: 1, answers: 1 });
  r = await call('POST', '/api/sync', { body });
  assert.deepEqual(r.body.stored, { attempts: 0, practice_rounds: 0, answers: 0 });
  const [d] = await sql`SELECT units_done::int, minutes::int, rounds::int, answers::int FROM daily_activity WHERE day = '2026-12-15'`;
  assert.deepEqual({ ...d }, { units_done: 1, minutes: 18, rounds: 1, answers: 1 });
});

await test('notes: newer wins', async () => {
  await call('POST', '/api/sync', { body: { notes: [{ course: 'dsa', unit: 'two-sum', body: 'first', updated_at: t0 }] } });
  await call('POST', '/api/sync', { body: { notes: [{ course: 'dsa', unit: 'two-sum', body: 'stale', updated_at: t0 - 1 }] } });
  await call('POST', '/api/sync', { body: { notes: [{ course: 'dsa', unit: 'two-sum', body: 'Forgot the complement check.', updated_at: t0 + 1 }] } });
  const [n] = await sql`SELECT body FROM notes`;
  assert.equal(n.body, 'Forgot the complement check.');
});

await test('bad input is refused and nothing is written', async () => {
  const before = (await sql`SELECT count(*)::int AS n FROM unit_progress`)[0].n;
  const cases = [
    { progress: [prog('ok-unit', 'solved', t0), prog('Bad Unit', 'solved', t0)] },
    { progress: [prog('x', 'finished', t0)] },
    { progress: [{ course: 'DSA', unit: 'x', status: 'open', updated_at: t0 }] },
    { progress: [prog('x', 'open', 'yesterday')] },
    { progress: [prog('x', 'open', t0, { first_done: '15/12/2026' })] },
    { attempts: [ev({ id: 'not-a-uuid' })] },
    { attempts: [ev({ minutes: -1 })] },
    { practice_rounds: [ev({ solved: 'yes' })] },
    { answers: [ev({ day: undefined })] },
    { progress: 'nope' },
    { surprise: [] },
  ];
  for (const body of cases) {
    const r = await call('POST', '/api/sync', { body });
    assert.equal(r.status, 400, JSON.stringify(body).slice(0, 80)); assert.ok(r.body.error);
  }
  assert.equal((await call('POST', '/api/sync', { raw: '{not json' })).status, 400);
  assert.equal((await call('POST', '/api/sync', { raw: '[]' })).status, 400);
  assert.equal((await sql`SELECT count(*)::int AS n FROM unit_progress`)[0].n, before);
});

await test('pull: everything, then only what changed', async () => {
  const all = await call('GET', '/api/sync');
  assert.equal(all.status, 200);
  assert.equal(all.body.progress.length, 3); assert.equal(all.body.attempts.length, 1); assert.equal(all.body.notes.length, 1);
  const two = all.body.progress.find(p => p.unit === 'two-sum');
  assert.equal(two.first_done, '2026-12-15'); assert.deepEqual(two.state, { s: true });
  assert.equal(all.body.attempts[0].day, '2026-12-15');
  assert.ok(!Number.isNaN(Date.parse(all.body.now)));
  // Pretend the next pull happens 10 minutes later: rows older than since minus the overlap are left out.
  await sql`UPDATE unit_progress SET changed_at = now() - interval '1 hour' WHERE unit <> '3sum'`;
  await sql`UPDATE notes SET changed_at = now() - interval '1 hour'`;
  await sql`UPDATE attempts SET changed_at = now() - interval '1 hour'`;
  await sql`UPDATE practice_rounds SET changed_at = now() - interval '1 hour'`;
  await sql`UPDATE answers SET changed_at = now() - interval '1 hour'`;
  const since = new Date(Date.now() - 10 * 60_000).toISOString();
  const later = await call('GET', `/api/sync?since=${encodeURIComponent(since)}`);
  assert.deepEqual(later.body.progress.map(p => p.unit), ['3sum']);
  assert.equal(later.body.notes.length + later.body.attempts.length + later.body.practice_rounds.length + later.body.answers.length, 0);
  assert.equal((await call('GET', '/api/sync?since=garbage')).status, 400);
});

await test('export: one file with everything', async () => {
  const r = await call('GET', '/api/export');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-disposition'), /attachment; filename="eaglehunt-\d{4}-\d{2}-\d{2}\.json"/);
  assert.equal(r.body.profile.name, 'Vasu'); assert.equal(r.body.progress.length, 3); assert.equal(r.body.answers.length, 1);
});

await test('unknown route and method', async () => {
  assert.equal((await call('GET', '/api/nope')).status, 404);
  assert.equal((await call('DELETE', '/api/me')).status, 404);
  assert.equal((await call('GET', '/api/me/')).status, 200);
});

await sql.end();
console.log(process.exitCode ? 'API tests failed.' : `${passed} API tests passed.`);
