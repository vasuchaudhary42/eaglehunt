// Local run without Cloudflare or Neon: serves web/ and the API against a local PostgreSQL.
//   DATABASE_URL=postgres://you@127.0.0.1:5432/eaglehunt node api/dev-server.mjs [port]
//   add FAKE_SPEECH="text to return" to try the English word check without Cloudflare
//   add --hot (npm run dev:hot): the page reloads when a file under web/ changes, and the offline cache is switched off
// Open http://localhost:<port> and http://127.0.0.1:<port>: two origins, so two separate "devices".
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { watch } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import postgres from 'postgres';
import { handle } from './app.mjs';

const WEB = fileURLToPath(new URL('../web/', import.meta.url));
const ARGS = process.argv.slice(2);
const HOT = ARGS.includes('--hot');
const PORT = Number(ARGS.find(a => /^\d+$/.test(a)) || 8790);
// --hot: every HTML page gets a small script that listens on /__hot and reloads when a file under web/ changes.
// The service worker would keep serving old files (it is cache-first), so in this mode sw.js is replaced by one that
// clears the caches and removes itself. Nothing here is served in production: only this local server has it.
const clients = new Set();
const HOT_TAG = `<script>(() => { const es = new EventSource('/__hot'); let was = false; es.onmessage = () => location.reload(); es.onopen = () => { if (was) location.reload(); was = true; }; })();</script>`;
const HOT_SW = `self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) await caches.delete(k); await self.registration.unregister(); for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url); })()));`;
if (HOT) {
  let timer = null;
  watch(WEB, { recursive: true }, (ev, name) => {
    if (!name || /(^|\/)\.|~$|\.swp$/.test(String(name))) return;
    clearTimeout(timer);
    timer = setTimeout(() => { console.log(`changed: ${name} -> reload (${clients.size} page${clients.size === 1 ? '' : 's'})`); for (const c of clients) c.write('data: reload\n\n'); }, 120);
  });
}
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
    const out = await handle(new Request(url, { method: req.method, headers: req.headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : body }), { db, accessKey: process.env.ACCESS_KEY, openOwner: Boolean(db) && !process.env.ACCESS_KEY, push: process.env.VAPID_PUBLIC_KEY ? { publicKey: process.env.VAPID_PUBLIC_KEY, privateJwk: process.env.VAPID_PRIVATE_KEY, subject: 'https://localhost' } : null, ai });
    res.writeHead(out.status, Object.fromEntries(out.headers)); res.end(Buffer.from(await out.arrayBuffer()));
    return;
  }
  if (HOT && url.pathname === '/__hot') {
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive' }); res.write('retry: 1000\n\n');
    clients.add(res); req.on('close', () => clients.delete(res));
    return;
  }
  if (HOT && url.pathname === '/sw.js') { res.writeHead(200, { 'content-type': 'text/javascript', 'cache-control': 'no-store' }); res.end(HOT_SW); return; }
  let path = decodeURIComponent(url.pathname); if (path.endsWith('/')) path += 'index.html';
  const file = normalize(join(WEB, path));
  if (!file.startsWith(WEB.endsWith(sep) ? WEB : WEB + sep)) { res.writeHead(403).end(); return; }
  try {
    let data = await readFile(file);
    const head = { 'content-type': TYPES[extname(file)] || 'application/octet-stream' };
    if (HOT) { head['cache-control'] = 'no-store'; if (extname(file) === '.html') data = Buffer.from(data.toString('utf8').replace(/<\/body>|$/i, m => HOT_TAG + m)); }
    res.writeHead(200, head); res.end(data);
  }
  catch { res.writeHead(404, { 'content-type': 'text/plain' }).end('not found'); }
}).listen(PORT, () => console.log(`EagleHunt dev: http://localhost:${PORT} (API ${db ? 'on local PostgreSQL' : 'without a database'}${HOT ? ', hot reload on' : ''})`));
