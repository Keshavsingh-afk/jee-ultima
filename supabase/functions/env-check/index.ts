import { createClient } from 'jsr:@supabase/supabase-js@2';
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
// Lists secret NAMES and value lengths only (never values) to debug configuration. v2
Deno.serve(async (req) => {
  const t = req.headers.get('x-job-token');
  const { data } = t ? await db.from('worker_auth').select('token').eq('token', t).maybeSingle() : { data: null };
  if (!data) return new Response('unauthorized', { status: 401 });
  const skip = /^(SUPABASE_|DENO_|SB_|PATH|HOME|HOSTNAME|TMPDIR|LANG|TZ)/;
  const out = Object.entries(Deno.env.toObject()).filter(([k]) => !skip.test(k)).map(([k, v]) => ({ name: JSON.stringify(k), len: v.length }));
  return Response.json({ total_env_vars: Object.keys(Deno.env.toObject()).length, custom: out });
});
