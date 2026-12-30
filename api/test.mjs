// API test against a LOCAL PostgreSQL. It empties the tables, so it refuses any other host.
//   TEST_DATABASE_URL=postgres://user@127.0.0.1:5432/eaglehunt_test node api/test.mjs
// The database needs every db/migrations/*.up.sql applied first.
import postgres from 'postgres';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { cleanUp, handle, sendReminders } from './app.mjs';
import { cleanEmail, cleanPhone, isEasy, randomMpin, sha256 } from './accounts.mjs';
import { b64u, concat, encrypt, hkdf } from './push.mjs';

const url = process.env.TEST_DATABASE_URL;
if (!url) { console.error('Set TEST_DATABASE_URL to a local test database.'); process.exit(2); }
const host = new URL(url).hostname;
if (!['127.0.0.1', 'localhost', '::1', '[::1]'].includes(host)) { console.error(`Refusing ${host}: this test empties tables. Use a local database.`); process.exit(2); }

const sql = postgres(url, { onnotice: () => {} });
const db = { query: (text, params) => sql.unsafe(text, params ?? []) };
const SECRET = 'test-secret-0123456789abcdef';
let KEY = '';      // the owner's session token, set below
const BASE = 'https://eaglehunt.test';

let PUSH = null;   // set by the reminder tests
let AI = null;     // set by the speech tests
const call = async (method, path, { body, key = KEY, raw, ip } = {}) => {
  const headers = {};
  if (key) headers.authorization = `Bearer ${key}`;
  if (ip) headers['cf-connecting-ip'] = ip;
  if (body !== undefined || raw !== undefined) headers['content-type'] = 'application/json';
  const res = await handle(new Request(BASE + path, { method, headers, body: raw ?? (body === undefined ? undefined : JSON.stringify(body)) }), { db, accessKey: SECRET, push: PUSH, ai: AI });
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : null, headers: res.headers };
};

let passed = 0;
const test = async (name, fn) => {
  try { await fn(); passed++; console.log(`  ok  ${name}`); }
  catch (e) { console.error(`FAIL  ${name}\n${e.stack}`); process.exitCode = 1; }
};

await sql`TRUNCATE unit_progress, notes, attempts, practice_rounds, answers, push_subscriptions, sessions, auth_limits`;
await sql`DELETE FROM profiles WHERE NOT is_owner`;
await sql`UPDATE profiles SET name = 'Me', email = NULL, phone = NULL, mpin_hash = NULL, target_date = NULL, daily_goal = 3 WHERE is_owner`;

// ---------- accounts ----------
const OWNER = '00000000-0000-4000-8000-000000000001';
const setCode = async (code, until = "1 hour") => sql.unsafe(`UPDATE profiles SET setup_hash = $1, setup_until = now() + interval '${until}' WHERE is_owner`, [await sha256(code)]);
await test('set-up: only the right, fresh code makes the owner account, once', async () => {
  const body = { code: 'abc-def-123', name: 'Owner Test', phone: '98765 43210', email: 'Owner@Example.com', mpin: '4827' };
  assert.equal((await call('POST', '/api/setup', { body })).status, 403);
  await setCode('abc-def-123', '-1 minute'); assert.equal((await call('POST', '/api/setup', { body })).status, 403);
  await setCode('abc-def-123');
  assert.equal((await call('POST', '/api/setup', { body: { ...body, code: 'abc-def-124' } })).status, 403);
  assert.equal((await call('POST', '/api/setup', { body: { ...body, mpin: '1234' } })).status, 400);
  const r = await call('POST', '/api/setup', { body });
  assert.equal(r.status, 200); assert.equal(r.body.user.id, OWNER); assert.equal(r.body.user.role, 'admin');
  assert.equal(r.body.user.phone, '+919876543210'); assert.equal(r.body.user.email, 'owner@example.com');
  KEY = r.body.token;
  assert.equal((await call('POST', '/api/setup', { body })).status, 403);         // the code works once
});

await test('phone, email and MPIN rules', async () => {
  for (const p of ['9876543210', '09876543210', '919876543210', '+91 98765-43210', '0091 9876543210']) assert.equal(cleanPhone(p), '+919876543210', p);
  assert.equal(cleanPhone('+1 (415) 555-2671'), '+14155552671');
  for (const p of ['', '12345', '1234567890', '+911234567890', 'abc', '98765432101', null]) assert.throws(() => cleanPhone(p), undefined, String(p));
  for (const e of ['', 'a', 'a@b', 'a b@c.in', '<a@b.com>', 'a@b.com, c@d.com']) assert.throws(() => cleanEmail(e), undefined, e);
  for (const p of ['0000', '1234', '4321', '7890', '0987']) assert.ok(isEasy(p), p);
  for (let i = 0; i < 3000; i++) { const p = randomMpin(); assert.match(p, /^\d{4}$/); assert.ok(!isEasy(p)); }
});

let ASHA = '', ASHA_ID = '';
await test('register: anybody can, the MPIN is not stored as text, the same phone or email is refused', async () => {
  const body = { name: '  Asha   Rao ', phone: '9123456780', email: 'asha@example.com', mpin: '7391' };
  const r = await call('POST', '/api/register', { body, key: null, ip: '1.1.1.1' });
  assert.equal(r.status, 201); assert.equal(r.body.user.name, 'Asha Rao'); assert.equal(r.body.user.role, 'user');
  ASHA = r.body.token; ASHA_ID = r.body.user.id;
  assert.ok(!JSON.stringify(r.body).includes('7391') && !('mpin_hash' in r.body.user));
  const [row] = await sql`SELECT * FROM profiles WHERE id = ${ASHA_ID}`;
  assert.equal(row.phone, '+919123456780'); assert.match(row.mpin_hash, /^[0-9a-f]{64}$/); assert.equal(row.created_by, 'self'); assert.equal(row.is_owner, false);
  const [ses] = await sql`SELECT token_hash FROM sessions WHERE profile_id = ${ASHA_ID}`; assert.notEqual(ses.token_hash, ASHA);
  let x = await call('POST', '/api/register', { body: { ...body, email: 'other@example.com', phone: '+91 91234 56780' }, key: null }); assert.equal(x.status, 409); assert.match(x.body.error, /phone/);
  x = await call('POST', '/api/register', { body: { ...body, email: 'ASHA@example.com', phone: '9123456781' }, key: null }); assert.equal(x.status, 409); assert.match(x.body.error, /email/);
  for (const bad of [{ mpin: '12' }, { mpin: '12a4' }, { mpin: 7391 }, { mpin: '1111' }, { name: ' ' }, { phone: '123' }, { email: 'x' }]) assert.equal((await call('POST', '/api/register', { body: { ...body, phone: '9000000001', email: 'n@example.com', ...bad }, key: null })).status, 400, JSON.stringify(bad));
  const sneaky = await call('POST', '/api/register', { body: { name: 'Sneaky One', phone: '9000000009', email: 's@example.com', mpin: '7391', role: 'admin', is_owner: true }, key: null, ip: '1.1.1.9' });
  assert.equal(sneaky.body.user.role, 'user');
});

await test('sign in with phone or email; wrong tries lock the account, also when they come all at once', async () => {
  for (const login of ['9123456780', '+91 91234 56780', 'Asha@Example.com']) assert.equal((await call('POST', '/api/login', { body: { login, mpin: '7391' }, key: null })).status, 200, login);
  const wrong = await call('POST', '/api/login', { body: { login: '9123456780', mpin: '7392' }, key: null });
  const nobody = await call('POST', '/api/login', { body: { login: '9111111111', mpin: '7392' }, key: null });
  assert.equal(wrong.status, 401); assert.deepEqual(nobody.body, wrong.body); assert.equal(nobody.status, 401);
  assert.equal((await call('POST', '/api/login', { body: { login: '9123456780', mpin: '7391' }, key: null })).status, 200);   // right: the count starts again
  const many = await Promise.all(Array.from({ length: 20 }, (_, i) => call('POST', '/api/login', { body: { login: '9123456780', mpin: String(2000 + i) }, key: null, ip: '2.2.2.2' })));
  assert.equal(many.filter(r => r.status === 401).length, 5); assert.equal(many.filter(r => r.status === 429).length, 15);
  const locked = await call('POST', '/api/login', { body: { login: 'asha@example.com', mpin: '7391' }, key: null });
  assert.equal(locked.status, 429); assert.match(locked.body.error, /15 minutes/);
  assert.equal((await call('GET', '/api/me', { key: ASHA })).status, 200);                                                  // a signed-in device goes on
  for (const [tries, words] of [[9, /1 hour,/], [14, /24 hours/], [19, /24 hours/]]) {
    await sql`UPDATE auth_limits SET tries = ${tries}, locked_until = now() - interval '1 second' WHERE key = ${'mpin:' + ASHA_ID}`;
    assert.equal((await call('POST', '/api/login', { body: { login: '9123456780', mpin: '2000' }, key: null })).status, 401);
    assert.match((await call('POST', '/api/login', { body: { login: '9123456780', mpin: '7391' }, key: null })).body.error, words);
  }
  await sql`DELETE FROM auth_limits`;
});

await test('one network address gets 60 sign-in tries and 10 new accounts an hour', async () => {
  let last; for (let i = 0; i < 61; i++) last = await call('POST', '/api/login', { body: { login: `90000${String(10000 + i)}`, mpin: '5938' }, key: null, ip: '3.3.3.3' });
  assert.equal(last.status, 429);
  assert.equal((await call('POST', '/api/login', { body: { login: '9123456780', mpin: '7391' }, key: null, ip: '4.4.4.4' })).status, 200);
  await sql`UPDATE auth_limits SET started_at = now() - interval '61 minutes' WHERE key LIKE 'login:%'`;
  assert.equal((await call('POST', '/api/login', { body: { login: '9123456780', mpin: '7391' }, key: null, ip: '3.3.3.3' })).status, 200);
  for (let i = 0; i < 11; i++) last = await call('POST', '/api/register', { body: { name: 'Many', phone: `80000${10000 + i}`, email: `m${i}@example.com`, mpin: '7391' }, key: null, ip: '5.5.5.5' });
  assert.equal(last.status, 429);
  assert.ok(!(await sql`SELECT key FROM auth_limits`).some(r => r.key.includes('3.3.3.3')));
  await sql`DELETE FROM profiles WHERE name IN ('Many', 'Sneaky One')`; await sql`DELETE FROM auth_limits`;
});

await test('each learner has only the own progress, notes, answers and export', async () => {
  const row = { course: 'dsa', unit: 'two-sum', status: 'solved', updated_at: Date.now(), state: { s: true, by: 'asha' } };
  await call('POST', '/api/sync', { key: ASHA, body: { progress: [row], notes: [{ course: 'dsa', unit: 'two-sum', body: 'Asha note', updated_at: Date.now() }], attempts: [{ id: randomUUID(), course: 'dsa', unit: 'two-sum', day: '2026-12-15', at: Date.now(), minutes: 5 }] } });
  const mine = (await call('GET', '/api/sync')).body, hers = (await call('GET', '/api/sync', { key: ASHA })).body;
  assert.deepEqual([mine.progress.length, mine.notes.length, mine.attempts.length], [0, 0, 0]);
  assert.deepEqual([hers.progress.length, hers.notes.length, hers.attempts.length], [1, 1, 1]);
  await call('POST', '/api/sync', { body: { progress: [{ ...row, state: { by: 'owner' }, updated_at: Date.now() + 9999 }] } });
  assert.equal((await call('GET', '/api/sync', { key: ASHA })).body.progress[0].state.by, 'asha');
  const out = await call('GET', '/api/export', { key: ASHA });
  assert.equal(out.body.profile.name, 'Asha Rao'); assert.ok(!JSON.stringify(out.body).includes('Owner Test'));
  await call('PATCH', '/api/me', { key: ASHA, body: { daily_goal: 9 } });
  assert.equal((await call('GET', '/api/me')).body.daily_goal, 3);
  await sql`DELETE FROM unit_progress WHERE profile_id = ${OWNER}`;
});

await test('admin pages: only for the admin', async () => {
  for (const [m, p] of [['GET', '/api/admin/users'], ['POST', '/api/admin/users'], ['PATCH', `/api/admin/users/${OWNER}`], ['POST', `/api/admin/users/${OWNER}/mpin`], ['GET', '/api/admin/nope']]) {
    const body = m === 'GET' ? undefined : { name: 'X Y', phone: '9000000002', email: 'x@example.com' };
    assert.equal((await call(m, p, { key: ASHA, body })).status, 403, p); assert.equal((await call(m, p, { key: null, body })).status, 401, p);
  }
});

await test('admin: adds a user with an automatic MPIN, finds, edits, resets, blocks', async () => {
  const add = await call('POST', '/api/admin/users', { body: { name: 'Ravi 100% <b>', phone: '9234567801', email: 'ravi@example.com' } });
  assert.equal(add.status, 201); assert.match(add.body.mpin, /^\d{4}$/); assert.equal(add.body.user.created_by, 'admin');
  const id = add.body.user.id, enter = mpin => call('POST', '/api/login', { body: { login: '9234567801', mpin }, key: null });
  const inn = await enter(add.body.mpin); assert.equal(inn.status, 200);
  assert.equal((await call('POST', '/api/admin/users', { body: { name: 'Again', phone: '9234567801', email: 'r2@example.com' } })).status, 409);
  const list = await call('GET', '/api/admin/users');
  assert.equal(list.body.total, 3); assert.equal(list.body.users[0].id, id); assert.ok(!JSON.stringify(list.body).includes('hash'));
  assert.equal(list.body.users.find(u => u.id === ASHA_ID).units_done, 1);
  for (const [q, n] of [['asha', 1], ['92345', 1], ['+91 92345 67801', 1], ['100%', 1], ['%', 1], ['_', 0], ['example.com', 3], ['zzz', 0]]) assert.equal((await call('GET', `/api/admin/users?q=${encodeURIComponent(q)}`)).body.total, n, q);
  assert.equal((await call('PATCH', `/api/admin/users/${id}`, { body: { name: 'Ravi Kumar', phone: '9234567802' } })).body.user.phone, '+919234567802');
  assert.equal((await call('PATCH', `/api/admin/users/${id}`, { body: { phone: '9123456780' } })).status, 409);
  await call('PATCH', `/api/admin/users/${id}`, { body: { phone: '9234567801' } });
  const reset = await call('POST', `/api/admin/users/${id}/mpin`);
  assert.equal((await call('GET', '/api/me', { key: inn.body.token })).status, 401);                    // signed out everywhere
  const again = await enter(reset.body.mpin); assert.equal(again.status, 200);
  if (reset.body.mpin !== add.body.mpin) assert.equal((await enter(add.body.mpin)).status, 401);
  assert.equal((await call('PATCH', `/api/admin/users/${id}`, { body: { is_active: false } })).body.user.is_active, false);
  assert.equal((await call('GET', '/api/me', { key: again.body.token })).status, 401);
  assert.equal((await enter(reset.body.mpin)).status, 403);
  await call('PATCH', `/api/admin/users/${id}`, { body: { is_active: true } }); assert.equal((await enter(reset.body.mpin)).status, 200);
  assert.equal((await call('PATCH', `/api/admin/users/${OWNER}`, { body: { is_active: false } })).status, 400);
  assert.equal((await call('POST', `/api/admin/users/${OWNER}/mpin`)).status, 400);
  assert.equal((await call('POST', `/api/admin/users/${randomUUID()}/mpin`)).status, 404);
  assert.equal((await call('PATCH', '/api/admin/users/not-an-id', { body: {} })).status, 404);
});

await test('change the own MPIN: the old one is needed, other devices are signed out; sign out ends the session', async () => {
  const other = (await call('POST', '/api/login', { body: { login: '9123456780', mpin: '7391' }, key: null })).body.token;
  assert.equal((await call('POST', '/api/mpin', { key: ASHA, body: { old: '7390', mpin: '5820' } })).status, 403);
  assert.equal((await call('POST', '/api/mpin', { key: ASHA, body: { old: '7391', mpin: '2222' } })).status, 400);
  assert.equal((await call('POST', '/api/mpin', { key: ASHA, body: { old: '7391', mpin: '5820' } })).status, 200);
  assert.equal((await call('GET', '/api/me', { key: other })).status, 401); assert.equal((await call('GET', '/api/me', { key: ASHA })).status, 200);
  assert.equal((await call('POST', '/api/login', { body: { login: '9123456780', mpin: '7391' }, key: null })).status, 401);
  assert.equal((await call('POST', '/api/logout', { key: ASHA })).status, 200); assert.equal((await call('GET', '/api/me', { key: ASHA })).status, 401);
});

await test('devices: listed for the own account only, and one can be signed out', async () => {
  const enter = async (login, mpin) => (await call('POST', '/api/login', { body: { login, mpin }, key: null })).body.token;
  const a = await enter('9123456780', '5820'), b = await enter('9123456780', '5820'), l = (await call('GET', '/api/sessions', { key: a })).body.sessions;
  assert.equal(l.filter(s => s.current).length, 1); assert.equal(l[0].current, true); assert.ok(l.every(s => /^[0-9a-f]{16}$/.test(s.id)));
  const other = (await sha256(b)).slice(0, 16); assert.ok(l.some(s => s.id === other));
  assert.equal((await call('POST', `/api/sessions/${other}/end`)).status, 404);              // the admin's session is another learner's
  assert.equal((await call('GET', '/api/me', { key: b })).status, 200);
  assert.equal((await call('POST', `/api/sessions/${other}/end`, { key: a })).status, 200);
  assert.equal((await call('GET', '/api/me', { key: b })).status, 401); assert.equal((await call('GET', '/api/me', { key: a })).status, 200);
});

await test('admin: figures, filters, and one user with finished units but no notes', async () => {
  const all = (await call('GET', '/api/admin/users')).body, f = all.figures;
  assert.deepEqual([f.all, f.by_admin, f.blocked], [3, 1, 0]); assert.equal(all.total, 3); assert.equal(f.new_week >= 2, true);
  assert.equal((await call('GET', '/api/admin/users?show=admin')).body.total, 1);
  assert.equal((await call('GET', '/api/admin/users?show=blocked')).body.total, 0);
  const one = await call('GET', `/api/admin/users/${ASHA_ID}`);
  assert.deepEqual(one.body.done, { dsa: ['two-sum'] }); assert.ok(!JSON.stringify(one.body).includes('Asha note') && !JSON.stringify(one.body).includes('hash'));
  const t = (await call('POST', '/api/login', { body: { login: '9123456780', mpin: '5820' }, key: null })).body.token;
  assert.equal((await call('GET', `/api/admin/users/${OWNER}`, { key: t })).status, 403);
});

await test('an old session ends; the clean-up removes it', async () => {
  const t = (await call('POST', '/api/login', { body: { login: '9123456780', mpin: '5820' }, key: null })).body.token;
  await sql`UPDATE sessions SET last_used = now() - interval '2 hours', expires_at = now() + interval '1 minute' WHERE token_hash = ${await sha256(t)}`;
  assert.equal((await call('GET', '/api/me', { key: t })).status, 200);
  const [s1] = await sql`SELECT expires_at > now() + interval '100 days' AS longer FROM sessions WHERE token_hash = ${await sha256(t)}`; assert.ok(s1.longer);
  await sql`UPDATE sessions SET expires_at = now() - interval '1 second' WHERE token_hash = ${await sha256(t)}`;
  assert.equal((await call('GET', '/api/me', { key: t })).status, 401);
  await cleanUp(db); assert.equal((await sql`SELECT 1 FROM sessions WHERE expires_at < now()`).length, 0);
  await sql`DELETE FROM profiles WHERE NOT is_owner`; await sql`UPDATE profiles SET name = 'Me' WHERE is_owner`; await sql`DELETE FROM auth_limits`;
});

await test('a localhost page may call the API, another site may not', async () => {
  const ask = (origin, method, key) => handle(new Request(BASE + '/api/me', { method, headers: { origin, ...(key ? { authorization: `Bearer ${key}` } : {}) } }), { db, accessKey: SECRET });
  const pre = await ask('http://localhost:8790', 'OPTIONS');
  assert.equal(pre.status, 204); assert.equal(pre.headers.get('access-control-allow-origin'), 'http://localhost:8790');
  assert.equal((await ask('http://127.0.0.1:8797', 'GET', KEY)).headers.get('access-control-allow-origin'), 'http://127.0.0.1:8797');
  assert.equal((await ask('http://localhost:8790', 'GET')).status, 401);
  for (const o of ['https://evil.example', 'http://localhost.evil.example', 'https://localhost:8790.evil.example']) assert.equal((await ask(o, 'GET', KEY)).headers.get('access-control-allow-origin'), null);
});

await test('vocab: all words, then "same", then a change made in the database reaches the device', async () => {
  const all = await call('GET', '/api/vocab');
  assert.equal(all.status, 200); assert.equal(all.body.words.length, 1496); assert.equal(all.body.sets.length, 65);
  const w = all.body.words.find(x => x.id === 'swamped');
  assert.equal(w.shelf, 'words'); assert.equal(w.topic, 'Work'); assert.equal(w.level, 1); assert.equal(w.ex.length, 2); assert.ok(w.pos);
  assert.deepEqual((await call('GET', `/api/vocab?v=${all.body.version}`)).body, { version: all.body.version, same: true });
  await db.query("UPDATE vocab_words SET meaning = 'very busy' WHERE id = 'swamped'"); await db.query("UPDATE vocab_words SET is_active = false WHERE id = 'hectic'");
  const next = await call('GET', `/api/vocab?v=${all.body.version}`);
  assert.equal(next.body.words.find(x => x.id === 'swamped').m, 'very busy'); assert.equal(next.body.words.length, 1495);
  await db.query("UPDATE vocab_words SET meaning = $1 WHERE id = 'swamped'", [w.m]); await db.query("UPDATE vocab_words SET is_active = true WHERE id = 'hectic'");
  assert.equal((await call('GET', '/api/vocab', { key: null })).status, 200);     // the words are the same for everybody, so no sign-in
});

await test('other websites are refused', async () => {
  const ask = (path, origin, body) => handle(new Request(BASE + path, { method: body ? 'POST' : 'GET', headers: { origin }, body }), { db, accessKey: SECRET });
  for (const o of ['https://evil.example', 'null']) { assert.equal((await ask('/api/login', o, '{}')).status, 403); assert.equal((await ask('/api/register', o, '{}')).status, 403); }
  assert.equal((await ask('/api/login', BASE, '{}')).status, 400);
  assert.equal((await handle(new Request(BASE + '/api/me'), { db })).status, 503);
});

await test('health needs no key and reports set-up', async () => {
  const r = await call('GET', '/api/health', { key: null });
  assert.equal(r.status, 200); assert.deepEqual(r.body, { ok: true, key_set: true, database: true });
  const none = await handle(new Request(BASE + '/api/health'), { db, accessKey: '' });
  assert.equal(none.status, 503);
});

await test('every other route needs a signed-in user', async () => {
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

// ---------- reminders ----------
const enc = new TextEncoder(), dec = new TextDecoder();
// A pretend browser: its own key pair and auth secret, and a decrypt that follows RFC 8291 from the receiving side.
const browser = async () => {
  const pair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const pub = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey)), auth = crypto.getRandomValues(new Uint8Array(16));
  return {
    keys: { p256dh: b64u.encode(pub), auth: b64u.encode(auth) },
    async decrypt(body) {
      const salt = body.slice(0, 16), rs = new DataView(body.buffer, body.byteOffset + 16, 4).getUint32(0), idlen = body[20];
      const asPub = body.slice(21, 21 + idlen), cipher = body.slice(21 + idlen);
      assert.equal(rs, 4096); assert.equal(idlen, 65);
      const asKey = await crypto.subtle.importKey('raw', asPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
      const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: asKey }, pair.privateKey, 256));
      const ikm = await hkdf(auth, shared, concat(enc.encode('WebPush: info\0'), pub, asPub), 32);
      const cek = await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16), nonce = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
      const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['decrypt']);
      const plain = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: nonce }, key, cipher));
      assert.equal(plain[plain.length - 1], 2);                     // last-record delimiter
      return JSON.parse(dec.decode(plain.slice(0, -1)));
    },
  };
};
const vapid = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const vapidPub = b64u.encode(await crypto.subtle.exportKey('raw', vapid.publicKey));
let sentRequests = [], replyStatus = 201;
const fakeFetch = async (url, init) => { sentRequests.push({ url, init }); return new Response(null, { status: replyStatus }); };
const pushConfig = { publicKey: vapidPub, privateJwk: JSON.stringify(await crypto.subtle.exportKey('jwk', vapid.privateKey)), subject: 'https://eaglehunt.test', fetch: fakeFetch };
const checkVapid = async (req) => {
  const m = req.init.headers.authorization.match(/^vapid t=([^.]+)\.([^.]+)\.([^,]+), k=(.+)$/);
  assert.ok(m, 'vapid header shape'); assert.equal(m[4], vapidPub);
  const claims = JSON.parse(dec.decode(b64u.decode(m[2])));
  assert.equal(claims.aud, new URL(req.url).origin); assert.equal(claims.sub, 'https://eaglehunt.test'); assert.ok(claims.exp > Date.now() / 1000);
  const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, vapid.publicKey, b64u.decode(m[3]), enc.encode(`${m[1]}.${m[2]}`));
  assert.ok(ok, 'vapid signature verifies');
  assert.equal(req.init.headers['content-encoding'], 'aes128gcm');
};

await test('reminders: encryption matches the worked example in RFC 8291 byte for byte', async () => {
  const pub = b64u.decode('BP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A8');
  const jwk = { kty: 'EC', crv: 'P-256', d: 'yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw', x: b64u.encode(pub.slice(1, 33)), y: b64u.encode(pub.slice(33, 65)) };
  const serverKeys = {
    privateKey: await crypto.subtle.importKey('jwk', jwk, { name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']),
    publicKey: await crypto.subtle.importKey('raw', pub, { name: 'ECDH', namedCurve: 'P-256' }, true, []),
  };
  const body = await encrypt('When I grow up, I want to be a watermelon', 'BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4', 'BTBZMqHH6r4Tts7J_aSIgg', { salt: b64u.decode('DGv6ra1nlYgDCS1FRnbzlw'), serverKeys });
  assert.equal(b64u.encode(body), 'DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN');
});

await test('reminders: refused until the server has keys', async () => {
  PUSH = null;
  const r = await call('GET', '/api/push/key');
  assert.equal(r.status, 503); assert.match(r.body.error, /setup-push/);
});

const phone = await browser();
const ENDPOINT = 'https://push.example.test/send/abc123';

await test('reminders: subscribe, bad input refused, test message decrypts and is signed', async () => {
  PUSH = pushConfig;
  assert.equal((await call('GET', '/api/push/key')).body.key, vapidPub);
  assert.equal((await call('GET', '/api/push/key', { key: null })).status, 401);
  for (const body of [{ endpoint: 'http://x', keys: phone.keys, hour: 8, tz_offset: -330 }, { endpoint: ENDPOINT, keys: {}, hour: 8, tz_offset: -330 }, { endpoint: ENDPOINT, keys: phone.keys, hour: 24, tz_offset: -330 }, { endpoint: ENDPOINT, keys: phone.keys, hour: 8, tz_offset: 5000 }]) {
    assert.equal((await call('POST', '/api/push/subscribe', { body })).status, 400, JSON.stringify(body).slice(0, 60));
  }
  assert.equal((await call('POST', '/api/push/test')).status, 400);           // nobody subscribed yet
  const s = await call('POST', '/api/push/subscribe', { body: { endpoint: ENDPOINT, keys: phone.keys, hour: 8, tz_offset: -330 } });
  assert.equal(s.status, 200);
  sentRequests = [];
  const t = await call('POST', '/api/push/test');
  assert.deepEqual(t.body, { devices: 1, sent: 1 });
  assert.equal(sentRequests.length, 1); assert.equal(sentRequests[0].url, ENDPOINT);
  await checkVapid(sentRequests[0]);
  const msg = await phone.decrypt(sentRequests[0].init.body);
  assert.equal(msg.title, 'Interview Hunt (test)'); assert.match(msg.body, /^Reminders work\./);
});

await test('reminders: sent once at the chosen local time, only when reviews are due', async () => {
  await sql`TRUNCATE unit_progress`;
  const at = iso => new Date(iso);
  sentRequests = [];
  // 08:05 in India = 02:35 UTC. Nothing due yet: checked, nothing sent.
  let r = await sendReminders({ db, push: PUSH, now: at('2026-12-20T02:35:00Z') });
  assert.deepEqual(r, { checked: 1, sent: 0 }); assert.equal(sentRequests.length, 0);
  // Next day: one problem due by next_review, one older record due 7 days after solving, one mastered, one not yet due.
  await call('POST', '/api/sync', { body: { progress: [
    { course: 'dsa', unit: 'two-sum', status: 'solved', first_done: '2026-12-01', next_review: '2026-12-21', state: { s: true, n: '2026-12-21' }, updated_at: t0 },
    { course: 'dsa', unit: 'old-one', status: 'solved', first_done: '2026-12-10', state: { s: true, d: '2026-12-10' }, updated_at: t0 },
    { course: 'dsa', unit: 'mastered', status: 'solved', first_done: '2026-11-01', state: { s: true, r: true, n: null }, updated_at: t0 },
    { course: 'dsa', unit: 'later', status: 'solved', first_done: '2026-12-20', next_review: '2026-12-24', state: { s: true, n: '2026-12-24' }, updated_at: t0 },
  ] } });
  r = await sendReminders({ db, push: PUSH, now: at('2026-12-21T01:35:00Z') });          // 07:05 local: not yet
  assert.deepEqual(r, { checked: 0, sent: 0 });
  r = await sendReminders({ db, push: PUSH, now: at('2026-12-21T03:00:00Z') });          // 08:30 local: past the half hour
  assert.deepEqual(r, { checked: 0, sent: 0 });
  r = await sendReminders({ db, push: PUSH, now: at('2026-12-21T02:30:00Z') });          // 08:00 local
  assert.deepEqual(r, { checked: 1, sent: 1 });
  const msg = await phone.decrypt(sentRequests[0].init.body);
  assert.equal(msg.body, '2 reviews due today. A few minutes now keeps your streak going.');
  assert.equal(msg.url, 'courses/dsa/index.html#today');
  r = await sendReminders({ db, push: PUSH, now: at('2026-12-21T02:45:00Z') });          // same day again: nothing
  assert.deepEqual(r, { checked: 0, sent: 0 });
});

await test('reminders: a subscription the browser dropped is removed', async () => {
  replyStatus = 410;
  const r = await call('POST', '/api/push/test');
  assert.deepEqual(r.body, { devices: 1, sent: 0 });
  assert.equal((await sql`SELECT count(*)::int AS n FROM push_subscriptions`)[0].n, 0);
  replyStatus = 201;
  assert.equal((await call('POST', '/api/push/unsubscribe', { body: { endpoint: ENDPOINT } })).status, 200);
});

// ---------- speech to text ----------
const AUDIO = Buffer.from('x'.repeat(600)).toString('base64');
await test('speech: refused until the server has a model, and needs the key', async () => {
  let r = await call('POST', '/api/speech', { body: { audio: AUDIO } });
  assert.equal(r.status, 503);
  AI = { run: async () => ({ text: '' }) };
  r = await call('POST', '/api/speech', { body: { audio: AUDIO }, key: 'wrong-key-0123456789' });
  assert.equal(r.status, 401);
});

await test('speech: the recording goes to the model, text and word times come back', async () => {
  const seen = [];
  AI = { run: async (model, input) => {
    seen.push({ model, input });
    return { text: ' I am a web developer. ', word_count: 5, transcription_info: { language: 'en', duration: 2.4 }, segments: [
      { words: [{ word: ' I', start: 0.1, end: 0.2 }, { word: ' am', start: 0.2, end: 0.4 }, { word: ' a', start: 0.4, end: 0.5 }] },
      { words: [{ word: ' web', start: 0.9, end: 1.2 }, { word: ' developer.', start: 1.2, end: 1.9 }, { word: ' ', start: 2, end: 2 }, { word: 'x' }] },
    ] };
  } };
  const r = await call('POST', '/api/speech', { body: { audio: AUDIO, type: 'audio/webm' } });
  assert.equal(r.status, 200);
  assert.equal(r.body.text, 'I am a web developer.');
  assert.deepEqual(r.body.words.map(w => w.w), ['I', 'am', 'a', 'web', 'developer.']);
  assert.deepEqual(r.body.words[3], { w: 'web', start: 0.9, end: 1.2 });
  assert.equal(r.body.secs, 2.4);
  assert.equal(seen.length, 1);
  assert.equal(seen[0].model, '@cf/openai/whisper-large-v3-turbo');
  assert.deepEqual(seen[0].input, { audio: AUDIO, language: 'en' });      // the model is told the language, never the text being read
});

await test('speech: a model with no word times still answers; bad input is refused before the model runs', async () => {
  let runs = 0;
  AI = { run: async () => { runs++; return { text: 'hello' }; } };
  const r = await call('POST', '/api/speech', { body: { audio: AUDIO } });
  assert.deepEqual(r.body, { text: 'hello', words: [], secs: null });
  for (const body of [{}, { audio: 5 }, { audio: 'short' }, { audio: `${AUDIO.slice(0, 500)} not base64 !` }]) {
    assert.equal((await call('POST', '/api/speech', { body })).status, 400, JSON.stringify(body).slice(0, 60));
  }
  assert.equal((await call('POST', '/api/speech', { raw: `{"audio":"${'A'.repeat(2_000_001)}"}` })).status, 413);
  assert.equal(runs, 1);
});

await test('speech: an unreadable recording is 422, a used-up allowance is 429', async () => {
  const quiet = console.error; console.error = () => {};
  AI = { run: async () => { throw new Error('5006: could not decode the audio'); } };
  let r = await call('POST', '/api/speech', { body: { audio: AUDIO } });
  assert.equal(r.status, 422);
  AI = { run: async () => { throw new Error('4006: you have used up your daily free allocation of 10,000 neurons'); } };
  r = await call('POST', '/api/speech', { body: { audio: AUDIO } });
  console.error = quiet;
  assert.equal(r.status, 429); assert.ok(r.body.error);
});

await sql.end();
console.log(process.exitCode ? 'API tests failed.' : `${passed} API tests passed.`);
