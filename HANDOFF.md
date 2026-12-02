# JEE Ultima (formerly PrepBuddy Study) – handoff for a new chat

Paste this file and `web-app/jee-ultima-v5.html` into the new chat, then say ONE thing to change. Do not rebuild anything; edit the existing file.

Live copy (edit this one): https://claude.ai/artifact/BjArtJ22qvUuRjszzDhc8H
Creators: Keshav Singh and Atharva Srivastava.

## What it is
Single-file JEE prep web app (HTML + CSS + JS, no build step), runs as a Claude artifact. Data in localStorage (`prepbuddy` state, `pbq` imported questions, `pbv` saved videos). Ranks/Groups use the artifact runtime and fall back to offline mode.

## Done in the latest session (v5)
- **Chapters + Notes merged** into one page (`#notes`). The old Home > Chapters tab and the sidebar Chapters entry redirect to it (`go()` and `pane()` patched). List of coloured chapter cards (tick = finished chapter, same `S.prep` data). Tap a chapter: block with tabs Notes / PYQs / Mock / Practice / Flashcards (`CV` state, `renderNotes()`).
- **Notes** are `NOTES` entries `{s,t,p:[points]}`; shown as swipeable pink paper pages (4 points per page, `notePages()`). Added notes for ALL Physics (19), all Chemistry (20) and all Maths (18) chapters (PW/Eduniti PDFs for Physics+Maths; Chemistry and 6 Maths chapters were written from standard knowledge, please spot-check). Added via two IIFEs before `const PAL`, merging into existing entries.
- **Flashcards** per chapter = note points + up to 8 PYQs (`fcDeck()`).
- **Videos page**: 14 default lecture buttons (`DVID` array, `renderDV()`), each opens YouTube in a new tab. Embedding is NOT possible: the published page blocks the YouTube iframe ("This content is blocked"), and downloading/re-hosting YouTube videos is not allowed and exceeds the 16 MB limit. Real lecture titles unknown (labelled Lecture 1 to 14).
- **Lessons learned**: (1) top-level code runs before `const $` exists, use `document.getElementById` (this caused a stuck "Checking your account..." screen); (2) new CSS class names must not collide with existing ones (`.tk` was an existing timetable class and broke the Planner: mine are prefixed `n`: `ntk`, `ncb`, `nfc`, `nch`, `nchc`, `npage`).

## Done earlier (v4)
- **Renamed** to JEE Ultima (logo, tab title, sign-in screen, Creators page). "PrepBuddy Focus" (Chrome extension / Android app) deliberately kept, it is the separate companion product.
- **1,134 PYQs imported** and injected as an IIFE before the `localStorage.getItem("pbq")` line (ids `p0`..`p1133`, difficulty "Medium"):
  - 2026 subject-wise: 555 (Maths 186, Physics 197, Chemistry 172). Chapter = from file names (exact). Shown as session "Subject-wise PYQs".
  - 2024: 579 from all 20 shifts (Jan + April). Chapters are GUESSED by a TF-IDF + LinearSVC classifier trained on the 2026 chapter labels, so some are wrong. Chapter names that closely matched the `CH` object were mapped to it.
- **Creators page**: section `#creators`, added to `VIEWS` and to the menu (✨ Creators).
- **Menu popup** (`#menu`) restyled as a NitroSense-style HUD (black, orange-to-blue chamfered border, hazard stripes, Orbitron/Rajdhani fonts via Google Fonts link in `<head>`).
- **Animated background**: `<canvas id="bgfx">` (fixed, z-index -1) drawn by the last `<script>`: drifting colour blobs, light streaks, scrolling perspective grid, rotating wireframe sphere, embers, plus ~14 floating JEE formulas (list `FM`) that fade gold to bright red. Dims in light theme, static frame for reduce-motion, pauses when tab hidden.

## NOT imported, and why
- **2023 PYQs**: PDFs have no answer key (solutions only, mostly without option numbers).
- **2025 PYQs**: question papers have no answers; only two separate solution PDFs have keys.
- **Numerical-answer questions** from 2024/2026 are skipped (test screen only supports 4 options).
- **Maths formulas are broken** in text extraction (especially 2026 PDFs: formulas are dropped). Physics/Chemistry mostly fine. Diagrams are missing.
Fix options: user supplies answer keys for 2023/2025; or render maths questions as page images (16 MB artifact limit applies).

## Data formats
- Question: `{id, s:"Physics|Chemistry|Maths", t:chapter, d, q (HTML), o:[4], a:correctIndex, e, y:"2024", ss:"April Session", sh:"04 Apr · Shift 1"}`. `y:"Sample"` = non-PYQ. Chapters list = `CH` object plus any extra `t` values (`chaps()`).
- `pyq-data/pyq_2024_2026.json`: the imported questions as `{s,t,q,o,a,y,ss,sh,e}` (raw, before HTML-escaping).
- `pyq-data/import_pyqs.py`: the importer (pdftotext + sklearn). Expects the unzipped PDFs under `x/`. 2024 uses `pdftotext -layout`, 2026 uses `-raw`.
- Bulk import: the PYQ Import box accepts a JSON array of question objects.

## Views (`VIEWS` array, `go(view)`)
dash, home (timer/chapters/stats/plan panes), todo, calv, practice, test (PYQs), daily, plan, progress, allow, ranks, groups, me, notes, videos, creators.

## Rules for editing here
- Publish small changes with the Artifact tool, action "edit" with url and old_str/new_str pairs; bigger rewrites: edit the file then publish with url.
- Top-level code runs before `const $` exists in places: use `document.getElementById` in top-level handlers.
- Allowed script hosts only: cdnjs, jsdelivr, tailwind CDN, jquery; stylesheets only from fonts.googleapis.com. No remote images.
- Always `node --check` the extracted script before publishing.

## Ideas for next
Add 2023/2025 once answer keys exist; fix wrong 2024 chapters; maths questions as images; Linear Inequalities and LPP chapter (notes exist in the PDF, no chapter in `CH`); Saleem Sir EM-waves formula sheet as notes; real lecture titles and timestamps; apply the HUD style to the home cards; glowing logo in the background sphere.

## Other folders
See BLOCKERS.md for the site blocker (`chrome-extension/`) and app blocker (`android-app/`), both unchanged this session; `old-PrepBuddy-Project-Handoff.pdf` is the older plain-language summary (uses the old name).
