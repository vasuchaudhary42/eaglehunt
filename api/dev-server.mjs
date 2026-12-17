// Local run without Cloudflare or Neon: serves web/ and the API against a local PostgreSQL.
//   DATABASE_URL=postgres://you@127.0.0.1:5432/eaglehunt ACCESS_KEY=<16+ chars> node api/dev-server.mjs [port]
//   add FAKE_SPEECH="text to return" to try the English word check without Cloudflare
// Open http://localhost:<port> and http://127.0.0.1:<port>: two origins, so two separate "devices".
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import postgres from 'postgres';
import { handle } from './app.mjs';

const WEB = fileURLToPath(new URL('../web/', import.meta.url));
const PORT = Number(process.argv[2] || 8790);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const sql = process.env.DATABASE_URL ? postgres(process.env.DATABASE_URL, { onnotice: () => {} }) : null;
const db = sql && { query: (text, params) => sql.unsafe(text, params ?? []) };
// FAKE_SPEECH="some text": a stand-in for Workers AI, so the English course's word check can be tried locally.
// It reads only WAV, so the page has to fall back from the browser's own recording format, as a strict model would force.
const ai = process.env.FAKE_SPEECH ? { run: async (model, input) => { if (!input.audio.startsWith('UklGR')) throw new Error('could not decode the audio'); return { text: process.env.FAKE_SPEECH, segments: [] }; } } : null;

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
    const chunks = []; for await (const c of req) chunks.push(c);
    const body = chunks.length ? Buffer.concat(chunks) : undefined;
    const out = await handle(new Request(url, { method: req.method, headers: req.headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : body }), { db, accessKey: process.env.ACCESS_KEY, push: process.env.VAPID_PUBLIC_KEY ? { publicKey: process.env.VAPID_PUBLIC_KEY, privateJwk: process.env.VAPID_PRIVATE_KEY, subject: 'https://localhost' } : null, ai });
    res.writeHead(out.status, Object.fromEntries(out.headers)); res.end(Buffer.from(await out.arrayBuffer()));
    return;
  }
  let path = decodeURIComponent(url.pathname); if (path.endsWith('/')) path += 'index.html';
  const file = normalize(join(WEB, path));
  if (!file.startsWith(WEB.endsWith(sep) ? WEB : WEB + sep)) { res.writeHead(403).end(); return; }
  try { const data = await readFile(file); res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' }); res.end(data); }
  catch { res.writeHead(404, { 'content-type': 'text/plain' }).end('not found'); }
}).listen(PORT, () => console.log(`EagleHunt dev: http://localhost:${PORT} (API ${db ? 'on local PostgreSQL' : 'without a database'})`));
