import { createClient } from 'jsr:@supabase/supabase-js@2';
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

// POST {url: raw JSON url of pyq array, review_url?: raw url of manual_review_queue.json}
// Idempotent upsert. Never deletes. Existing explanations are labelled ai_draft (not verified).
Deno.serve(async (req) => {
  const secret = Deno.env.get('WORKER_SECRET');
  if (!secret || req.headers.get('x-worker-secret') !== secret) return new Response('unauthorized', { status: 401 });
  const { url, review_url } = await req.json().catch(() => ({}));
  const ok = (u: string) => /^https:\/\/(raw\.githubusercontent\.com|github\.com)\//.test(u);
  if (!url || !ok(url) || (review_url && !ok(review_url))) return Response.json({ error: 'urls must be github raw urls' }, { status: 400 });
  const r = await fetch(url); if (!r.ok) return Response.json({ error: 'fetch failed ' + r.status }, { status: 502 });
  const data: any[] = await r.json();
  const review = new Set<string>();
  if (review_url) { try { const arr: any[] = await (await fetch(review_url)).json(); arr.forEach((x) => review.add(`${x.year}-${x.index}`)); } catch (_) { /* ignore */ } }
  const qs: any[] = [], ks: any[] = [];
  data.forEach((x, i) => {
    const id = `${x.y}-${i}`;
    qs.push({ id, year: Number(x.y), subject: x.s, chapter: x.t, topic: x.sh ?? null, question: x.q, options: x.o,
      explanation: x.e || null, explanation_status: x.e ? 'ai_draft' : 'none', needs_review: review.has(id), source: x.ss ?? null });
    ks.push({ question_id: id, answer: 'ABCD'[x.a], key_source: 'handoff-v5 pyq json' });
  });
  for (let i = 0; i < qs.length; i += 200) {
    const a = await db.from('questions').upsert(qs.slice(i, i + 200)); if (a.error) return Response.json({ error: a.error.message, at: i }, { status: 500 });
    const b = await db.from('question_keys').upsert(ks.slice(i, i + 200)); if (b.error) return Response.json({ error: b.error.message, at: i }, { status: 500 });
  }
  return Response.json({ upserted: qs.length, flagged_needs_review: qs.filter((q) => q.needs_review).length });
});
