// Cloudflare Worker entry. Static files in web/ are served by Cloudflare directly
// (free, no Worker run); only /api/* reaches this code (see run_worker_first in wrangler.jsonc).
// Secrets, set in the Cloudflare dashboard, never in the repo:
//   DATABASE_URL  Neon connection string
//   ACCESS_KEY    the one key every device sends
import { neon } from '@neondatabase/serverless';
import { handle } from './app.mjs';

let cached = null;   // one driver per Worker instance
const dbFor = url => {
  if (!url) return null;
  if (!cached || cached.url !== url) {
    const sql = neon(url);
    cached = { url, db: { query: (text, params) => sql.query(text, params) } };
  }
  return cached.db;
};

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api' || pathname.startsWith('/api/')) {
      return handle(request, { db: dbFor(env.DATABASE_URL), accessKey: env.ACCESS_KEY });
    }
    return env.ASSETS.fetch(request);
  },
};
