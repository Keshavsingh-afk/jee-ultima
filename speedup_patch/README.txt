JEE Ultima speed patch (applies to web/ on the `restructure` branch)
Files: web/vercel.json (new), web/index.html, web/vite.config.ts, web/src/App.tsx
Changes: lazy-loaded spaces + modals, non-blocking Google Fonts (400/500/600 mono), immutable caching for /assets, build target es2022.
Result: first-load JS 125 KB -> 93 KB gzip; each space loads on demand. Typecheck + build pass.
Upload: GitHub > restructure branch > web/ > Add file > Upload files (keep same folder paths). Nothing merged to main.
Vercel: Root Directory must be `web` before main is switched to this.
