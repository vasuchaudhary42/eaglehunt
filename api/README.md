# api

The API logic (not built yet): plain `Request` -> `Response` handlers for profile, sync, today, stats
and export, backed by Neon PostgreSQL. the Cloudflare Worker that serves `web/` runs it at `/api/*`, so it can move to a Node.js server later unchanged. Design: `docs/ECOSYSTEM.md`, sections 5 and 6.
