# mobile

Nothing to build here, by decision (2026-12-16). The website itself is the phone app:

- **Install**: the EagleHunt home page shows an Install button where the browser offers one (Android, Chrome, Edge),
  and the Add to Home Screen steps on iPhone (Safari: Share -> Add to Home Screen).
- **Offline**: the service worker (`web/sw.js`) keeps every course file on the device.
- **Daily reminder**: Web Push from the Worker, turned on per device on the home page. On iPhone it works only in the
  installed app (iOS 16.4+).

A Capacitor APK would add a build toolchain and nothing the installed site lacks. An iPhone app needs a paid Apple
Developer account. Revisit only if the installed site cannot do something that is needed. See `docs/ECOSYSTEM.md`, section 4.
