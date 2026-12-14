# EagleHunt

A personal study space for interview preparation. Today it holds one course, data structures and algorithms; more courses are added later in `courses/`.

Everything runs in the browser: the courses, Interview mode and your progress. There is no server code and no build step. Once the app has been opened, it works offline.

## Deploy (pick one, about 5 minutes)

All three are free and serve over HTTPS, which offline support and installation require.

**Netlify Drop (no account setup, fastest)**
1. Open https://app.netlify.com/drop
2. Drag this whole folder onto the page.
3. Netlify gives you a URL like `https://something.netlify.app`. Rename it in Site settings if you like.

**GitHub Pages**
1. Create a new repository and push the contents of this folder to it (index.html at the root).
2. In the repository: Settings → Pages → Source: “Deploy from a branch” → Branch: `main`, folder `/ (root)`.
3. The app appears at `https://<your-username>.github.io/<repo>/` within a minute or two.

**Vercel**
1. In this folder, run `npx vercel` and accept the defaults (no framework, no build command).
2. Run `npx vercel --prod` for the production URL.

## Install on iPhone

1. Open your URL in **Safari** (Chrome on iOS cannot install web apps).
2. Tap the Share button, then **Add to Home Screen**, then **Add**.
3. Open it from the home screen: it runs full-screen, without the Safari bar, and keeps working offline.

On Android or desktop Chrome or Edge, use the install icon in the address bar, or the menu → “Install app”.

## Your progress

- Progress is saved on each device, in the browser storage of your app's URL. It never leaves your device.
- To back it up or move it to another device: Handbook home → **Export progress**, then on the other device → **Import progress**.
- Deleting the home-screen app or clearing Safari website data deletes the progress on that device, so export a backup now and then.
- Progress belongs to the site's domain (for example `you.github.io`), not to the path, so renaming the repository keeps it. Moving to a different domain starts an empty tracker: import your backup there.

## Updating the app later

If you replace any file, open `sw.js`, change `VERSION` (for example `eaglehunt-v1` → `eaglehunt-v2`) and deploy again. The installed app picks up the new version the next time it is opened while online; close and reopen it once more to see it.

## What is inside

| Path | Contents |
|---|---|
| `index.html` | Home: the courses and your progress in each |
| `courses/registry.js` | The list of courses and the files each one serves |
| `courses/dsa/` | The DSA course: 19 topics, a page and an animation for each of 323 problems, Interview mode |
| `core/` | The shared look, fonts and icons |
| `sw.js` | Offline support (caches every file on first visit) |
| `manifest.webmanifest` | App name and home-screen icons |
| `tools/check.js` | `node tools/check.js` runs every course's checks; it must end with "All green." |
| `docs/ECOSYSTEM.md` | The design, and how new courses are added |
| `CLAUDE.md`, `.claude/skills/` | Notes for building and changing the courses with Claude |
