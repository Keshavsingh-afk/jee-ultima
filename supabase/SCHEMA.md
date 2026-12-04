# Supabase schema snapshot (project JEE_Ultima, ref ygwbxhjydbwtimftxols, ap-southeast-2)
Exported read-only on 2026-12-04 from information_schema / pg_policies. RLS is ON for all tables.

| table | rows | notes |
|---|---|---|
| questions | 1134 | id text PK (`<year>-<index>`), exam, year, shift, subject, chapter, topic, qtype (mcq), question, options jsonb, explanation, explanation_status (none/ai_draft/verified/needs_review), needs_review, source |
| question_keys | 1134 | question_id, answer (A-D), key_source. Kept apart so answers are never in public question rows |
| ai_jobs | 10 | id, kind, question_id, status, attempts/max_attempts(3), last_error, locked_at |
| ai_outputs | 1 | job_id, question_id, provider, model, content, final_answer, agrees_with_key, verified |
| provider_usage | 2 | provider, day, calls, failures (free-tier tracking) |
| profiles | 0 | id uuid, display_name |
| test_attempts | 0 | id, user_id, kind, started_at, submitted_at, score |
| test_responses | 0 | attempt_id, question_id, response, marked, time_spent_s |
| worker_auth | 1 | token (static job token for edge-function calls). Never read/export its value |

## RLS policies
- questions: SELECT for anon + authenticated (using true)
- profiles / test_attempts: ALL for authenticated where owner = auth.uid()
- test_responses: ALL for authenticated via parent attempt ownership
- all other tables: RLS on, no policies (service role only)

## Functions
- claim_ai_jobs(batch int) SECURITY DEFINER, not executable by anon
- rls_auto_enable() SECURITY DEFINER, executable by anon (see migrations/PROPOSED_0001_hardening.sql)

## Edge functions (all verify_jwt=false but each checks its own secret/token, returning 401 otherwise)
ai-router (x-worker-secret or x-job-token), seed-questions (x-worker-secret), env-check and gemini-test (x-job-token; debug only)

## Known gaps vs the platform plan
No tables for: bookmarks, notes, flashcard progress, planner/goals, backlog, mistake journal, chapters/topics taxonomy, notes content, analytics aggregates.
Questions have no numerical-type answers tested yet (qtype exists).
