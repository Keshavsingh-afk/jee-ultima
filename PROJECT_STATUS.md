# PROJECT_STATUS (updated 2026-12-04)

## Decisions
- Base app: web/ (padhofree React app). v5 HTML is legacy; content is ported into web/.
- Backend: Supabase project JEE_Ultima (ygwbxhjydbwtimftxols). JEE-Ultimaa (twwhxqzsxefeshpufkam) is empty and unused; do not delete without owner approval.
- GitHub is source of truth. Keys only as Supabase secrets.

## Completed (verified)
- v5 HTML JS parses; no secrets in repo.
- PYQ JSON: 1,134 rows, all with 4 options + valid key.
- Supabase: 9 tables with RLS, 1,134 questions + keys loaded, AI router + job queue + usage tracking, 4 edge functions each self-authenticating.
- web/ typechecks (tsc).
- Repo restructured (this commit); function sources and schema exported.

## In progress / partial
- Notes (57 chapters in v5): Chem + 6 Maths chapters unverified.
- PYQ chapter labels (2024) are classifier guesses.
- 572 of 1,134 questions have no explanation (555 from 2026, 17 from 2024).
- AI: 1 ai_output, 10 jobs; explanations are ai_draft only until verified.

## Pending
- web/ <-> Supabase wiring (auth, PYQ library from DB, CBT attempts saved to test_attempts/test_responses).
- Schema for bookmarks, notes, flashcards, planner, backlog, mistake journal, chapter taxonomy.
- 2023/2025 PYQs, numerical questions, missing content packs (see docs/HANDOFF.md).
- AI Tutor, Doubt Solver, AI Notebook; Analytics; PWA; deployment.

## Known issues
- vite build failed in audit sandbox (rolldown native binding); retry with clean `npm i` locally.
- 42 PYQs under 40 chars (likely lost formulas/diagrams).
- Old Gemini key leaked in a past chat: revoke (owner reports done 2026-12-04).
- anon role has TRUNCATE/REFERENCES/TRIGGER grants on public tables; rls_auto_enable() callable by anon. Fix proposed in supabase/migrations/PROPOSED_0001_hardening.sql (NOT applied).
- android-app/build.yml is a GitHub workflow but not under .github/workflows; inactive.

## Files changed this stage
Moved v5 -> legacy-web/, JSON/script -> pyq-data/, extension files -> chrome-extension/, Kotlin/Gradle -> android-app/, docs -> docs/. Added web/, supabase/, README.md, PROJECT_STATUS.md, .gitignore additions.

## Next steps
1. Owner uploads this restructure to a branch and reviews.
2. Owner approves hardening migration; apply.
3. Wire web/ to Supabase (anon read of questions, auth, attempts).
4. Port v5 content into web/; build CBT engine.
