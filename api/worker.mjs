// Cloudflare Worker entry. Static files in web/ are served by Cloudflare directly
// (free, no Worker run); only /api/* reaches this code (see run_worker_first in wrangler.jsonc).
// Secrets, set in the Cloudflare dashboard, never in the repo:
//   DATABASE_URL  Neon connection string
//   ACCESS_KEY    the server's own secret, 16 characters or more: MPINs are protected with it. Never change it: every MPIN would stop working
//   VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY   reminders (tools/setup-push.mjs makes and stores them)
// env.AI is the Workers AI binding from wrangler.jsonc (speech to text for the English course; free daily allowance).
import { neon } from '@neondatabase/serverless';
import { cleanUp, handle, sendReminders } from './app.mjs';

let cached = null;   // one driver per Worker instance
const dbFor = url => {
  if (!url) return null;
  if (!cached || cached.url !== url) {
    const sql = neon(url);
    cached = { url, db: { query: (text, params) => sql.query(text, params) } };
  }
  return cached.db;
};

const pushFor = env => (env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY ? { publicKey: env.VAPID_PUBLIC_KEY, privateJwk: env.VAPID_PRIVATE_KEY, subject: env.VAPID_SUBJECT } : null);

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api' || pathname.startsWith('/api/')) {
      return handle(request, { db: dbFor(env.DATABASE_URL), accessKey: env.ACCESS_KEY, push: pushFor(env), ai: env.AI || null });
    }
    return env.ASSETS.fetch(request);
  },
  // Every 30 minutes (wrangler.jsonc triggers): send the daily reminder to devices whose time it is.
  async scheduled(event, env, ctx) {
    ctx.waitUntil(sendReminders({ db: dbFor(env.DATABASE_URL), push: pushFor(env), now: new Date(event.scheduledTime) }).catch(e => console.error('reminders', e)));
    if (env.DATABASE_URL && new Date(event.scheduledTime).getUTCHours() === 20) ctx.waitUntil(cleanUp(dbFor(env.DATABASE_URL)).catch(e => console.error('clean-up', e)));   // at night in India
  },
};
