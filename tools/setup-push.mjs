// One-time set-up for daily review reminders. Run it yourself, from the repo root:
//
//   DATABASE_URL='<Neon connection string>' node tools/setup-push.mjs
//
// 1. Applies db/migrations/00002_push.up.sql with psql (safe to run twice).
// 2. Makes a VAPID key pair (the server's identity towards push services) and stores both halves
//    as Worker secrets with wrangler (you must be logged in: npx wrangler login). The private half
//    goes straight from this process to Cloudflare; it is never printed or written to a file.
//    If the secrets already exist they are kept, because new keys would cut off every device that
//    already turned reminders on. Pass --new-keys to replace them anyway.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const url = process.env.DATABASE_URL;
if (!url) { console.error("Set DATABASE_URL: DATABASE_URL='postgresql://...' node tools/setup-push.mjs"); process.exit(2); }

const run = (cmd, args, input) => spawnSync(cmd, args, { cwd: ROOT, input, encoding: 'utf8', stdio: [input === undefined ? 'inherit' : 'pipe', 'pipe', 'pipe'] });

console.log('1/2 Creating the reminders table ...');
const psql = run('psql', [url, '-X', '-q', '-v', 'ON_ERROR_STOP=1', '-f', 'db/migrations/00002_push.up.sql']);
if (psql.status !== 0) { console.error(psql.stderr || psql.error); process.exit(1); }
console.log('    done.');

console.log('2/2 Reminder keys on Cloudflare ...');
const list = run('npx', ['wrangler', 'secret', 'list']);
if (list.status !== 0) { console.error(list.stderr, '\nAre you logged in? Run: npx wrangler login'); process.exit(1); }
if (/VAPID_PRIVATE_KEY/.test(list.stdout) && !process.argv.includes('--new-keys')) {
  console.log('    already set, kept (pass --new-keys to replace them).');
} else {
  const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const raw = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
  const publicKey = Buffer.from(raw).toString('base64url');
  const privateJwk = JSON.stringify(await crypto.subtle.exportKey('jwk', pair.privateKey));
  for (const [name, value] of [['VAPID_PRIVATE_KEY', privateJwk], ['VAPID_PUBLIC_KEY', publicKey]]) {
    const put = run('npx', ['wrangler', 'secret', 'put', name], value);
    if (put.status !== 0) { console.error(put.stderr); process.exit(1); }
    console.log(`    ${name} stored.`);
  }
}
console.log('\nDone. Open the EagleHunt home page and turn on the daily reminder.');
