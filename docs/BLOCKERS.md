# Site blocker and app blocker (PrepBuddy Focus) - everything the next chat needs

Two separate companion products to the web app. Names still say "PrepBuddy Focus" on purpose. Neither was changed in the latest sessions.

## 1. Site blocker = `chrome-extension/` (Chrome and Edge, Manifest V3, v2.1.0)
Purpose: when focus mode is on in the web app, every website except the allowed list is blocked in that browser, and study time only counts while the browser window is in front.

Files: `manifest.json`, `background.js` (service worker: rules, session timer, study-time log), `bridge.js` (content script on every page, forwards messages the web page posts to itself via `window.postMessage` with `pb:"web"` to the extension), `defaults.js` (DEF: allow, block, trusted, strict, appUrl; AUTH Google login hosts; PRESETS), `popup.html/js`, `options.html/js`, `blocked.html/js`, `ui.css`, icons.

How it works:
- `declarativeNetRequest` redirect rules are applied while a session is active. Strict mode blocks everything not allowed; allowed = `cfg.allow` + `cfg.trusted` (claude.ai etc.) + Google auth hosts + the host of `appUrl`.
- Blocked page visits redirect to `cfg.appUrl` (the live web app link, must be https or localhost) or to the built-in `blocked.html`.
- Default allowed: pw.live, physicswallah.live, youtube.com, youtu.be, khanacademy.org, ncert.nic.in. Default block list (non-strict): instagram, facebook, x/twitter, tiktok, snapchat, reddit, discord, web.whatsapp, web.telegram, netflix, primevideo, hotstar, twitch, pinterest, 9gag.
- The web app and the extension handshake: the extension popup shows a gold "Trust it" box the first time a page asks to control focus mode (one time).
- Session state in `chrome.storage.local`: `cfg`, `sess`, `log` (seconds per day per subject), `blocks`, `pending`. Time accrues in at most 90 s gaps and only when the window is focused.

Install: `chrome://extensions` > Developer mode > Load unpacked > choose `chrome-extension/`. Open the web app, click the extension icon, tap Trust it, start a subject timer.

Limits: this browser only (not other browsers, not incognito unless allowed on the extensions page, not other apps). Stop is always possible from the popup or block page.

## 2. App blocker = `android-app/` (Kotlin, Jetpack Compose, never compiled)
Purpose: block distracting apps during a focus session, count study time only while the web app/allowed app is in front, hide the app from screenshots, show today's app usage.

Files (package `com.prepbuddy.focus`): `MainActivity.kt` (Compose UI: Focus, Apps, Stats tabs; `a11yOn`, `hasUsage`, `topApps`), `FocusService.kt` (AccessibilityService: tracks foreground app, 1 s tick adds study seconds, sends blocked apps away and opens the block screen; ignores phone, launcher, keyboard and system UI), `BlockActivity.kt` (block screen, excluded from recents), `Store.kt` (SharedPreferences: subject, allowed set, seconds per day/subject, block count), `accessibility_config.xml`, `AndroidManifest.xml` (PACKAGE_USAGE_STATS, FocusService with BIND_ACCESSIBILITY_SERVICE), Gradle files, `.github/workflows/build.yml`.
- `FLAG_SECURE` blocks screenshots, screen recording and the recents preview of the app.
- Social apps (WhatsApp, Instagram etc.) can never be put on the allowed list; YouTube can.

Build (no Android Studio): new GitHub repo, upload everything in `android-app/` (keep `.github`), Actions tab > Build APK > download `PrepBuddyFocus-debug-apk`, install on the phone. Or open the folder in Android Studio.
First run: Open settings > enable "PrepBuddy Focus blocker" in Accessibility (Android 13+: Settings > Apps > PrepBuddy Focus > three dots > Allow restricted settings). Apps tab: tick allowed apps. Focus tab: tap a subject.

Known gaps: never compiled, expect a small build error or two (paste the error text to fix). The blocker can be switched off in Settings (needs device-admin/parental-control to prevent). iOS is not possible (Screen Time needs Apple approval). The Android app and the extension do not talk to each other or to the web app yet; the web app's "Allowed sites" screen only syncs with the extension.

## Ideas for next
Compile and fix the Android project; sync allowed apps/sites and study time between the web app, extension and Android app; password or timed lock to stop turning the blocker off; schedule-based sessions.
