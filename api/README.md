# api

The API logic (not built yet): plain `Request` -> `Response` handlers for profile, sync, today, stats
and export, backed by Neon PostgreSQL. Cloudflare Pages Functions run it through a short adapter in
`functions/api/`, so it can move to a Node.js server later unchanged. Design: `docs/ECOSYSTEM.md`, sections 5 and 6.
