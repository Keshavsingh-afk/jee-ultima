import { createClient } from 'jsr:@supabase/supabase-js@2';
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
Deno.serve(async (req) => {
  const t = req.headers.get('x-job-token');
  const { data } = t ? await db.from('worker_auth').select('token').eq('token', t).maybeSingle() : { data: null };
  if (!data) return new Response('unauthorized', { status: 401 });
  const k = Deno.env.get('GEMINI_API_KEY') ?? '';
  const out: any = { keyLen: k.length };
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { headers: { 'x-goog-api-key': k }, signal: AbortSignal.timeout(20000) });
    const j = await r.json(); out.listStatus = r.status;
    out.models = (j.models ?? []).filter((m: any) => (m.supportedGenerationMethods ?? []).includes('generateContent')).map((m: any) => m.name.replace('models/', ''));
    out.listErr = j.error?.message?.slice(0, 200);
    for (const m of out.models.filter((n: string) => /flash/.test(n)).slice(0, 4)) {
      const g = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, { method: 'POST', headers: { 'x-goog-api-key': k, 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: 'Reply with only: FINAL_ANSWER: B' }] }] }), signal: AbortSignal.timeout(25000) }).catch((e) => ({ status: 0, text: async () => String(e) } as any));
      (out.tries ??= []).push({ m, status: g.status, body: (await g.text()).replace(/\s+/g, ' ').slice(0, 200) });
    }
  } catch (e) { out.err = String(e); }
  return Response.json(out);
});
