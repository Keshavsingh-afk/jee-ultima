-- PROPOSED, NOT APPLIED. Needs owner approval first.
-- Finding: role anon has TRUNCATE/REFERENCES/TRIGGER on every public table.
-- RLS does not govern TRUNCATE. PostgREST does not expose it, so risk is low, but remove it.
revoke truncate, references, trigger on all tables in schema public from anon, authenticated;
-- rls_auto_enable() is SECURITY DEFINER and callable by anon.
revoke execute on function public.rls_auto_enable() from anon, public;
-- Keep the existing public read on questions:
-- grant select on public.questions to anon, authenticated;  (already present)
