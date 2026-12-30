# Interview Hunt

A personal study space for interview preparation. Today it holds three courses: data structures and algorithms, Python for JavaScript developers, and English for your career. More are added later in `web/courses/`.

Everything runs in the browser: the courses, Interview mode and your progress. There is no build step. Learners sign in with phone or email and a 4-digit MPIN, and their progress is saved in the database. Once the app has been opened, it works offline.

## Deploy (free)

**Live**: https://eaglehunt.vasuchaudhary42.workers.dev

**Cloudflare Workers** (free; works with a private repo): a Worker connected to this GitHub repo serves `web/` as static assets. Build command `node tools/check.js`, so a failing check stops the deploy. Every push to `main` publishes the site. Cloudflare redirects `/x/index.html` to `/x/`; `web/sw.js` stores plain copies so offline still works.

**Any static host**: serve the `web/` folder as it is. There is no build step. HTTPS is required for offline support and installation.

Progress syncs through the API at `/api/*` (same Worker) into Neon PostgreSQL, and a daily reminder is sent by the Worker's schedule. One-time set-up of the reminder: `DATABASE_URL='...' node tools/setup-push.mjs`. Design: `docs/ECOSYSTEM.md`.

## Install on iPhone

1. Open your URL in **Safari** (Chrome on iOS cannot install web apps).
2. Tap the Share button, then **Add to Home Screen**, then **Add**.
3. Open it from the home screen: it runs full-screen, without the Safari bar, and keeps working offline.

On Android or desktop Chrome or Edge, use the install icon in the address bar, or the menu → “Install app”.

## Your progress

- Progress is saved on the device first, then in your account, so every device where you sign in shows the same.
- To back it up or move it to another device: Handbook home → **Export progress**, then on the other device → **Import progress**.
- Deleting the home-screen app or clearing Safari website data deletes the progress on that device, so export a backup now and then.
- Progress belongs to the site's domain (for example `you.github.io`), not to the path, so renaming the repository keeps it. Moving to a different domain starts an empty tracker: import your backup there.

## Updating the app later

If you replace any file, open `web/sw.js`, change `VERSION` (for example `eaglehunt-v1` → `eaglehunt-v2`) and deploy again. The installed app picks up the new version the next time it is opened while online; close and reopen it once more to see it.

## What is inside

| Path | Contents |
|---|---|
| `web/index.html` | Home: the courses and your progress in each |
| `web/courses/registry.js` | The list of courses and the files each one serves |
| `web/courses/dsa/` | The DSA course: 19 topics, a page and an animation for each of 337 problems, Interview mode |
| `web/courses/python/` | The Python course: 21 chapters of notes in two tracks (the language for JS developers; Python for AI), with reviews and notes |
| `web/courses/english/` | The English course: a 20-minute session a day for 24 weeks (story, sentence pattern, words, sound, a paragraph read aloud, writing, speaking), a Words tab (a word bank of about 1,240 words and phrases in eight lists, eight a day), long passages to read aloud, reference lists such as the verb forms, four short games, a Grammar tab (a 40-topic grammar syllabus with animations and practice: all 12 tenses, articles, prepositions, modals, voice, reported speech and more; and the course's own lessons) and a Write tab, both open at any time, a weekly talk with ChatGPT or Claude, and a word check for recordings |
| `web/core/` | The shared look, fonts and icons |
| `web/sw.js` | Offline support (caches every file on first visit) |
| `web/manifest.webmanifest` | App name and home-screen icons |
| `api/`, `db/`, `mobile/` | Planned: the API logic, PostgreSQL migrations, an optional Android app |
| `tools/check.js` | `node tools/check.js` runs every course's checks; it must end with "All green." |
| `docs/ECOSYSTEM.md` | The design, and how new courses are added |
| `CLAUDE.md`, `.claude/skills/` | Notes for building and changing the courses with Claude |
