// Accounts: register, sign in with phone or email and a 4-digit MPIN, sessions, and the admin's user list.
//
// - The MPIN is stored as an HMAC-SHA-256 with ACCESS_KEY, a secret that is not in the database. Four digits are only
//   10,000 values, so without that secret a stolen table would give every MPIN away. Changing ACCESS_KEY makes every MPIN useless.
// - Guessing is stopped by counting tries before the MPIN is looked at: 5 wrong ones lock the account for 15 minutes,
//   10 for an hour, and from 15 on every 5 for a day. One network address gets 60 tries an hour over all accounts.
// - A session is a random token. The browser keeps it; the database keeps only its SHA-256.
import { HttpError, bad, text } from './http.mjs';

const SESSION = '180 days';     // counted from the last use
const PAGE = 50;
const enc = new TextEncoder();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
export const sha256 = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
async function hmac(secret, s) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(s)));
}
const mpinHash = (secret, id, mpin) => hmac(secret, `mpin|${id}|${mpin}`);
const sameHash = (a, b) => { if (typeof a !== 'string' || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

// ---------- the fields ----------
export function cleanName(v) {
  const n = (text(v, 60) || '').replace(/\s+/g, ' ').trim();
  if (n.length < 2) throw bad('Enter the name (2 letters or more).');
  return n;
}
// One form for every spelling: +<country code><number>. Ten digits that start with 6 to 9 are an Indian mobile number.
export function cleanPhone(v) {
  const raw = (text(v, 30) || '').replace(/[\s().-]/g, '').replace(/^00/, '+');
  const p = /^(0|91)?[6-9]\d{9}$/.test(raw) ? `+91${raw.slice(-10)}` : raw;
  if (!/^\+[1-9]\d{7,14}$/.test(p) || (p.startsWith('+91') && !/^\+91[6-9]\d{9}$/.test(p))) throw bad('Enter a phone number with 10 digits. Outside India, start with + and the country code.');
  return p;
}
export function cleanEmail(v) {
  const e = (text(v, 200) || '').trim().toLowerCase();
  if (!/^[^\s@<>"',;:()\\]+@[^\s@<>"',;:()\\]+\.[^\s@.<>"',;:()\\]{2,}$/.test(e)) throw bad('Enter an email address like name@example.com.');
  return e;
}
// 0000, 1111, 1234, 4321 and the like are the first ones anybody tries.
export const isEasy = p => /^(\d)\1{3}$/.test(p) || '01234567890'.includes(p) || '09876543210'.includes(p);
export function cleanMpin(v) {
  if (typeof v !== 'string' || !/^\d{4}$/.test(v)) throw bad('The MPIN must be 4 digits.');
  if (isEasy(v)) throw bad('This MPIN is too easy to guess. Do not use 1111 or 1234.');
  return v;
}
export function randomMpin() {
  for (;;) {
    const n = crypto.getRandomValues(new Uint32Array(1))[0];
    if (n >= 4_294_960_000) continue;                 // so that every value is equally likely
    const p = String(n % 10_000).padStart(4, '0');
    if (!isEasy(p)) return p;
  }
}

// ---------- counting tries ----------
const wait = until => { const m = Math.max(1, Math.ceil((new Date(until) - Date.now()) / 60_000)); return m < 60 ? `${m} minute${m === 1 ? '' : 's'}` : `${Math.ceil(m / 60)} hour${m <= 60 ? '' : 's'}`; };
// Counts one try for an account, in one statement, so that many requests at the same moment cannot slip through.
async function countTry(db, key) {
  const ok = await db.query(
    `INSERT INTO auth_limits AS a (key) VALUES ($1)
     ON CONFLICT (key) DO UPDATE SET tries = a.tries + 1, updated_at = now(),
       locked_until = CASE WHEN (a.tries + 1) % 5 <> 0 THEN NULL
         ELSE now() + CASE WHEN a.tries + 1 >= 15 THEN interval '1 day' WHEN a.tries + 1 >= 10 THEN interval '1 hour' ELSE interval '15 minutes' END END
     WHERE a.locked_until IS NULL OR a.locked_until <= now()
     RETURNING tries`, [key]);
  if (ok.length) return;
  const [row] = await db.query('SELECT locked_until FROM auth_limits WHERE key = $1', [key]);
  throw new HttpError(429, `Too many wrong tries. Wait ${row && row.locked_until ? wait(row.locked_until) : 'a few minutes'}, or ask the admin for a new MPIN.`);
}
const clearTries = (db, key) => db.query('DELETE FROM auth_limits WHERE key = $1', [key]);
// At most `max` requests an hour from one network address.
async function perHour(db, secret, what, ip, max) {
  const [r] = await db.query(
    `INSERT INTO auth_limits AS a (key) VALUES ($1)
     ON CONFLICT (key) DO UPDATE SET updated_at = now(),
       tries = CASE WHEN a.started_at < now() - interval '1 hour' THEN 1 ELSE a.tries + 1 END,
       started_at = CASE WHEN a.started_at < now() - interval '1 hour' THEN now() ELSE a.started_at END
     RETURNING tries`, [`${what}:${await hmac(secret, `ip|${ip}`)}`]);
  if (r.tries > max) throw new HttpError(429, 'Too many tries from this network. Wait an hour and try again.');
}

// ---------- sessions ----------
const USER_COLS = 'id, name, email, phone, role, target_date::text AS target_date, daily_goal, created_at, updated_at';
const COLS_P = USER_COLS.replace(/(^|, )(\w)/g, '$1p.$2');
async function newSession(db, id) {
  const token = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  await db.query(`INSERT INTO sessions (token_hash, profile_id, expires_at) VALUES ($1, $2, now() + interval '${SESSION}')`, [await sha256(token), id]);
  await db.query('UPDATE profiles SET last_seen_at = now() WHERE id = $1', [id]);
  return token;
}
// The user of a request, or a 401.
export async function whoIs(db, token) {
  const no = () => new HttpError(401, 'Sign in again.');
  if (!token || token.length > 200) throw no();
  const hash = await sha256(token);
  const [u] = await db.query(`SELECT ${COLS_P}, s.last_used < now() - interval '1 hour' AS stale FROM sessions s JOIN profiles p ON p.id = s.profile_id
    WHERE s.token_hash = $1 AND s.expires_at > now() AND p.is_active`, [hash]);
  if (!u) throw no();
  const { stale, ...user } = u;
  if (stale) await db.query(`WITH s AS (UPDATE sessions SET last_used = now(), expires_at = now() + interval '${SESSION}' WHERE token_hash = $1 RETURNING profile_id) UPDATE profiles SET last_seen_at = now() FROM s WHERE id = s.profile_id`, [hash]);
  return { user, hash };
}
const answerWith = async (db, id) => {
  const token = await newSession(db, id);
  const [user] = await db.query(`SELECT ${USER_COLS} FROM profiles WHERE id = $1`, [id]);
  return { token, user };
};

// ---------- for everybody ----------
async function taken(db, phone, email, notId = null) {
  const [r] = await db.query('SELECT bool_or(phone = $1) AS phone, bool_or(lower(email) = $2) AS email FROM profiles WHERE (phone = $1 OR lower(email) = $2) AND ($3::uuid IS NULL OR id <> $3::uuid)', [phone, email, notId]);
  return new HttpError(409, r && r.phone ? 'This phone number already has an account.' : 'This email already has an account.');
}
async function insertUser(db, secret, body, mpin, by) {
  const name = cleanName(body.name), phone = cleanPhone(body.phone), email = cleanEmail(body.email), id = crypto.randomUUID();
  const made = await db.query(
    `INSERT INTO profiles (id, name, phone, email, mpin_hash, mpin_set_at, created_by) VALUES ($1, $2, $3, $4, $5, now(), $6) ON CONFLICT DO NOTHING RETURNING id`,
    [id, name, phone, email, await mpinHash(secret, id, mpin), by]);
  if (!made.length) throw await taken(db, phone, email);
  return id;
}
export async function register(db, secret, body, ip) {
  const mpin = cleanMpin(body.mpin); cleanName(body.name); cleanPhone(body.phone); cleanEmail(body.email);   // a typing slip costs no try
  await perHour(db, secret, 'register', ip, 10);
  return answerWith(db, await insertUser(db, secret, body, mpin, 'self'));
}
export async function login(db, secret, body, ip) {
  const given = (text(body.login, 200) || '').trim(), mpin = body.mpin;
  if (!given) throw bad('Enter your phone number or email.');
  if (typeof mpin !== 'string' || !/^\d{4}$/.test(mpin)) throw bad('The MPIN is 4 digits.');
  const isMail = given.includes('@'), id = isMail ? cleanEmail(given) : cleanPhone(given);
  await perHour(db, secret, 'login', ip, 60);
  const [p] = await db.query(`SELECT id, is_active, mpin_hash FROM profiles WHERE ${isMail ? 'lower(email)' : 'phone'} = $1`, [id]);
  const key = `mpin:${p ? p.id : await hmac(secret, `nobody|${id}`)}`;      // an unknown number is counted too, so the answers look alike
  await countTry(db, key);
  const right = sameHash(p && p.mpin_hash, await mpinHash(secret, p ? p.id : 'nobody', mpin));
  if (!right) throw new HttpError(401, 'The phone, email or MPIN is not right.');
  await clearTries(db, key);
  if (!p.is_active) throw new HttpError(403, 'This account is blocked. Ask the admin.');
  return answerWith(db, p.id);
}
// The owner's account gets its phone, email and MPIN here, once, with the code that db/apply.sh prints. A new code also replaces a forgotten MPIN.
export async function setup(db, secret, body, ip) {
  const name = cleanName(body.name), phone = cleanPhone(body.phone), email = cleanEmail(body.email), mpin = cleanMpin(body.mpin);
  const code = (text(body.code, 100) || '').trim().toLowerCase();
  await perHour(db, secret, 'setup', ip, 20);
  const [p] = await db.query('SELECT id FROM profiles WHERE is_owner AND setup_hash = $1 AND setup_until > now()', [await sha256(code)]);
  if (!p) throw new HttpError(403, 'This set-up code is wrong or too old. Run db/apply.sh again for a new one.');
  try {
    await db.query("UPDATE profiles SET name = $2, phone = $3, email = $4, mpin_hash = $5, mpin_set_at = now(), role = 'admin', is_active = true, setup_hash = NULL, setup_until = NULL, updated_at = now() WHERE id = $1",
      [p.id, name, phone, email, await mpinHash(secret, p.id, mpin)]);
  } catch (e) { if (e && e.code === '23505') throw await taken(db, phone, email, p.id); throw e; }
  await db.query('DELETE FROM sessions WHERE profile_id = $1', [p.id]);
  await clearTries(db, `mpin:${p.id}`);
  return answerWith(db, p.id);
}

// ---------- for the signed-in user ----------
export const logout = (db, hash) => db.query('DELETE FROM sessions WHERE token_hash = $1', [hash]);
export async function changeMpin(db, secret, me, hash, body) {
  if (typeof body.old !== 'string' || !/^\d{4}$/.test(body.old)) throw bad('Enter your present MPIN, 4 digits.');
  const next = cleanMpin(body.mpin), key = `mpin:${me.id}`;
  await countTry(db, key);
  const [p] = await db.query('SELECT mpin_hash FROM profiles WHERE id = $1', [me.id]);
  if (!sameHash(p.mpin_hash, await mpinHash(secret, me.id, body.old))) throw new HttpError(403, 'Your present MPIN is not right.');
  await clearTries(db, key);
  await db.query('UPDATE profiles SET mpin_hash = $2, mpin_set_at = now(), updated_at = now() WHERE id = $1', [me.id, await mpinHash(secret, me.id, next)]);
  await db.query('DELETE FROM sessions WHERE profile_id = $1 AND token_hash <> $2', [me.id, hash]);
  return { ok: true };
}

// The devices that are signed in. The start of the token's fingerprint names one; the token itself cannot be made from it.
export const listSessions = (db, me, hash) => db.query('SELECT left(token_hash, 16) AS id, created_at, last_used, token_hash = $2 AS current FROM sessions WHERE profile_id = $1 AND expires_at > now() ORDER BY token_hash = $2 DESC, last_used DESC LIMIT 50', [me.id, hash]);
export async function endSession(db, me, id) {
  const gone = await db.query('DELETE FROM sessions WHERE profile_id = $1 AND left(token_hash, 16) = $2 RETURNING 1 AS ok', [me.id, id]);
  if (!gone.length) throw new HttpError(404, 'This device is already signed out.');
  return { ok: true };
}

// ---------- for the admin ----------
const LIST_COLS = 'p.id, p.name, p.phone, p.email, p.role, p.is_active, p.created_by, p.created_at, p.last_seen_at, p.is_owner, p.mpin_hash IS NOT NULL AS has_mpin';
export async function listUsers(db, params) {
  const q = (params.get('q') || '').trim().slice(0, 100), page = Math.min(10_000, Math.max(0, Number.parseInt(params.get('page'), 10) || 0));
  const like = `%${q.replace(/[\\%_]/g, '\\$&')}%`, digits = q.replace(/\D/g, '');
  const show = { admin: "p.created_by = 'admin'", blocked: 'NOT p.is_active' }[params.get('show')] || 'true';
  const where = `${show} AND ($1 = '' OR p.name ILIKE $2 OR p.email ILIKE $2 OR ($3 <> '' AND p.phone LIKE '%' || $3 || '%'))`;
  const [users, [{ total }], [figures]] = await Promise.all([
    db.query(`SELECT ${LIST_COLS}, coalesce(u.n, 0)::int AS units_done FROM (SELECT * FROM profiles p WHERE ${where} ORDER BY p.created_at DESC, p.id LIMIT ${PAGE} OFFSET $4::int) p
      LEFT JOIN LATERAL (SELECT count(*) AS n FROM unit_progress WHERE profile_id = p.id AND status = 'solved') u ON true ORDER BY p.created_at DESC, p.id`, [q, like, digits, page * PAGE]),
    db.query(`SELECT count(*)::int AS total FROM profiles p WHERE ${where}`, [q, like, digits]),
    db.query(`SELECT count(*)::int AS all, count(*) FILTER (WHERE created_at > now() - interval '7 days')::int AS new_week, count(*) FILTER (WHERE last_seen_at > now() - interval '7 days')::int AS seen_week,
      count(*) FILTER (WHERE created_by = 'admin')::int AS by_admin, count(*) FILTER (WHERE NOT is_active)::int AS blocked FROM profiles`),
  ]);
  return { users, total, page, per_page: PAGE, figures };
}
const one = async (db, id) => { const [u] = await db.query(`SELECT ${LIST_COLS} FROM profiles p WHERE p.id = $1`, [id]); if (!u) throw new HttpError(404, 'No such user.'); return u; };
// One user with the ids of the finished units. Notes, answers and texts stay private: they are never read here.
export async function getUser(db, id) {
  const user = await one(db, id), done = {};
  for (const r of await db.query("SELECT course, unit FROM unit_progress WHERE profile_id = $1 AND status = 'solved' ORDER BY course, unit LIMIT 5000", [id])) (done[r.course] = done[r.course] || []).push(r.unit);
  return { user, done };
}
export async function addUser(db, secret, body) {
  const mpin = randomMpin();
  return { user: await one(db, await insertUser(db, secret, body, mpin, 'admin')), mpin };     // the only time the MPIN is shown
}
export async function editUser(db, me, id, body) {
  const u = await one(db, id), set = [], params = [id], put = (col, v) => { params.push(v); set.push(`${col} = $${params.length}`); };
  if ('name' in body) put('name', cleanName(body.name));
  if ('phone' in body) put('phone', cleanPhone(body.phone));
  if ('email' in body) put('email', cleanEmail(body.email));
  if ('is_active' in body) {
    if (typeof body.is_active !== 'boolean') throw bad('is_active must be true or false');
    if (!body.is_active && (u.is_owner || u.id === me.id)) throw bad('The admin account cannot be blocked.');
    put('is_active', body.is_active);
  }
  if (!set.length) throw bad('nothing to change');
  try { await db.query(`UPDATE profiles SET ${set.join(', ')}, updated_at = now() WHERE id = $1`, params); }
  catch (e) { if (e && e.code === '23505') throw await taken(db, 'phone' in body ? cleanPhone(body.phone) : null, 'email' in body ? cleanEmail(body.email) : null, id); throw e; }
  if (body.is_active === false) await db.query('DELETE FROM sessions WHERE profile_id = $1', [id]);
  return { user: await one(db, id) };
}
export async function resetMpin(db, secret, me, id) {
  if (id === me.id) throw bad('Change your own MPIN on your account page.');
  const user = await one(db, id), mpin = randomMpin();
  await db.query('UPDATE profiles SET mpin_hash = $2, mpin_set_at = now(), updated_at = now() WHERE id = $1', [id, await mpinHash(secret, id, mpin)]);
  await db.query('DELETE FROM sessions WHERE profile_id = $1', [id]);
  await clearTries(db, `mpin:${id}`);
  return { user, mpin };
}

// From the schedule: old sessions and old counts.
export async function cleanUp(db) {
  await db.query('DELETE FROM sessions WHERE expires_at < now()');
  await db.query("DELETE FROM auth_limits WHERE updated_at < now() - interval '30 days' OR (key NOT LIKE 'mpin:%' AND started_at < now() - interval '2 hours')");
}
