import { createClient } from 'jsr:@supabase/supabase-js@2';

// every outbound call gets a hard 30s timeout so a hung provider can never freeze a job
const _fetch = globalThis.fetch;
globalThis.fetch = (u: any, i: any = {}) => _fetch(u, { signal: AbortSignal.timeout(30000), ...i });

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { global: { fetch: _fetch } });
const env = (k: string) => Deno.env.get(k) || '';

type Out = { text: string; model: string };
type Provider = { name: string; enabled: () => boolean; call: (prompt: string) => Promise<Out> };

async function post(url: string, headers: Record<string, string>, body: unknown) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(`${r.status} ${(await r.text()).replace(/\s+/g, ' ').slice(0, 260)}`);
  return r.json();
}

const cache: Record<string, string[]> = {};
async function geminiModels(): Promise<string[]> {
  if (env('GEMINI_MODEL')) return [env('GEMINI_MODEL')];
  if (cache.gemini) return cache.gemini;
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { headers: { 'x-goog-api-key': env('GEMINI_API_KEY') } });
  if (!r.ok) throw new Error('list models ' + r.status);
  const j = await r.json();
  const names: string[] = (j.models ?? []).filter((m: any) => (m.supportedGenerationMethods ?? []).includes('generateContent')).map((m: any) => String(m.name).replace('models/', ''));
  const ver = (n: string) => Number((n.match(/(\d+(?:\.\d+)?)/) ?? [0, 0])[1]);
  const ok = (n: string) => /flash/.test(n) && !/(image|tts|live|thinking|exp|preview|audio|embed|vision|robotics)/.test(n);
  const good = names.filter(ok).sort((a, b) => ver(b) - ver(a) || Number(/lite/.test(a)) - Number(/lite/.test(b)));
  if (!good.length) throw new Error('no usable gemini model among: ' + names.slice(0, 15).join(','));
  return (cache.gemini = good.slice(0, 3));
}
async function groqModels(): Promise<string[]> {
  if (env('GROQ_MODEL')) return [env('GROQ_MODEL')];
  if (cache.groq) return cache.groq;
  const r = await fetch('https://api.groq.com/openai/v1/models', { headers: { Authorization: `Bearer ${env('GROQ_API_KEY')}` } });
  if (!r.ok) throw new Error('list models ' + r.status);
  const ids: string[] = ((await r.json()).data ?? []).map((m: any) => m.id);
  const usable = ids.filter((i) => !/(guard|whisper|tts|orpheus|prompt-guard|safeguard|embed)/.test(i));
  const pref = usable.filter((i) => /(llama-3\.3-70b|llama-4|gpt-oss-120b|qwen3-32b|70b)/.test(i));
  const pick = (pref.length ? pref : usable).slice(0, 3);
  if (!pick.length) throw new Error('no usable groq model among: ' + ids.slice(0, 15).join(','));
  return (cache.groq = pick);
}

const providers: Provider[] = [
  {
    name: 'gemini',
    enabled: () => !!env('GEMINI_API_KEY') && env('DISABLE_GEMINI') !== '1',
    call: async (p) => {
      let err = '';
      for (const model of await geminiModels()) {
        try {
          const j = await post(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
            { 'x-goog-api-key': env('GEMINI_API_KEY') }, { contents: [{ parts: [{ text: p }] }], generationConfig: { temperature: 0.2, maxOutputTokens: 3000 } });
          const text = j.candidates?.[0]?.content?.parts?.map((x: any) => x.text).join('') ?? '';
          if (text) return { text, model };
          err = 'empty';
        } catch (e) { err = `${model}: ${(e as Error).message}`; if (/429/.test(err)) break; }
      }
      throw new Error(err || 'no gemini model');
    },
  },
  {
    name: 'groq',
    enabled: () => !!env('GROQ_API_KEY') && env('DISABLE_GROQ') !== '1',
    call: async (p) => {
      let err = '';
      for (const model of await groqModels()) {
        try {
          const j = await post('https://api.groq.com/openai/v1/chat/completions', { Authorization: `Bearer ${env('GROQ_API_KEY')}` },
            { model, messages: [{ role: 'user', content: p }], temperature: 0.2, max_tokens: 3000 });
          const text = j.choices?.[0]?.message?.content ?? '';
          if (text) return { text, model };
          err = 'empty';
        } catch (e) { err = `${model}: ${(e as Error).message}`; if (/429/.test(err)) break; }
      }
      throw new Error(err || 'no groq model');
    },
  },
  {
    name: 'openrouter',
    enabled: () => !!env('OPENROUTER_API_KEY') && env('DISABLE_OPENROUTER') !== '1' && env('OPENROUTER_MODEL').endsWith(':free'),
    call: async (p) => {
      const model = env('OPENROUTER_MODEL');
      const j = await post('https://openrouter.ai/api/v1/chat/completions', { Authorization: `Bearer ${env('OPENROUTER_API_KEY')}` },
        { model, messages: [{ role: 'user', content: p }], temperature: 0.2, max_tokens: 3000 });
      return { text: j.choices?.[0]?.message?.content ?? '', model };
    },
  },
];

const today = () => new Date().toISOString().slice(0, 10);
async function usage(provider: string, failed: boolean) {
  const { data } = await db.from('provider_usage').select('calls,failures').eq('provider', provider).eq('day', today()).maybeSingle();
  await db.from('provider_usage').upsert({ provider, day: today(), calls: (data?.calls ?? 0) + 1, failures: (data?.failures ?? 0) + (failed ? 1 : 0) });
}

async function ask(prompt: string, exclude: string[] = []): Promise<Out & { provider: string }> {
  const errs: string[] = [];
  for (const p of providers.filter((x) => x.enabled() && !exclude.includes(x.name))) {
    try { const o = await p.call(prompt); await usage(p.name, false); if (o.text) return { ...o, provider: p.name }; errs.push(`${p.name}: empty`); }
    catch (e) { await usage(p.name, true); errs.push(`${p.name}: ${(e as Error).message}`); }
  }
  throw new Error('all providers failed: ' + errs.join(' | '));
}

function finalAnswer(t: string) { const m = [...t.matchAll(/FINAL_ANSWER:\s*(.+)/gi)].pop(); return m ? m[1].trim() : ''; }
function canon(s: string) {
  const t = s.trim().replace(/[*`]/g, '');
  const l = t.match(/^\(?([A-D])\)?(?:[\s.:)-]|$)/i);
  return l ? l[1].toUpperCase() : t.toLowerCase().replace(/\s+/g, '');
}
function qText(q: any) {
  const opts = (q.options || []).map((o: string, i: number) => `(${'ABCD'[i]}) ${o}`).join('\n');
  return `Subject: ${q.subject}\nChapter: ${q.chapter ?? ''}\nQuestion: ${q.question}\n${opts}`;
}

async function runJob(job: any) {
  const { data: q } = await db.from('questions').select('*').eq('id', job.question_id).single();
  const { data: k } = await db.from('question_keys').select('answer').eq('question_id', job.question_id).maybeSingle();
  if (!q) throw new Error('question missing');
  if (!k) throw new Error('no answer key; refusing to generate');
  if (q.needs_review) throw new Error('flagged needs_review; skipped');

  const a = await ask(`You are a JEE tutor. Solve step by step for a student. Show reasoning, then end with a line exactly: FINAL_ANSWER: <option letter A-D>\n\n${qText(q)}`);
  const mine = finalAnswer(a.text);
  let second: (Out & { provider: string }) | null = null;
  try { second = await ask(`Solve this JEE question independently. Reply with only one line: FINAL_ANSWER: <option letter A-D>\n\n${qText(q)}`, [a.provider]); } catch (_) { /* only one provider */ }
  const keyOk = canon(mine) === canon(k.answer);
  const secondAns = second ? finalAnswer(second.text) : '';
  const secondOk = second ? canon(secondAns) === canon(k.answer) : null;

  await db.from('ai_outputs').insert({ job_id: job.id, question_id: q.id, provider: a.provider, model: a.model, content: a.text, final_answer: mine, agrees_with_key: keyOk, verified: false });
  if (second) await db.from('ai_outputs').insert({ job_id: job.id, question_id: q.id, provider: second.provider, model: second.model, content: second.text, final_answer: secondAns, agrees_with_key: secondOk, verified: false });
  return keyOk && secondOk !== false ? 'done' : 'needs_review';
}

async function authorised(req: Request) {
  const s = env('WORKER_SECRET');
  if (s && req.headers.get('x-worker-secret') === s) return true;
  const t = req.headers.get('x-job-token');
  if (!t) return false;
  const { data } = await db.from('worker_auth').select('token').eq('token', t).maybeSingle();
  return !!data;
}

Deno.serve(async (req) => {
  if (!(await authorised(req))) return new Response('unauthorized', { status: 401 });
  const body = await req.json().catch(() => ({}));
  const active = providers.filter((p) => p.enabled()).map((p) => p.name);

  if (body.action === 'status') {
    const { data: jobs } = await db.from('ai_jobs').select('status');
    const counts: Record<string, number> = {};
    (jobs ?? []).forEach((j: any) => counts[j.status] = (counts[j.status] ?? 0) + 1);
    return Response.json({ providers_enabled: active, jobs: counts });
  }
  if (body.action === 'enqueue') {
    const limit = Math.min(Number(body.limit) || 50, 500);
    const { data: qs } = await db.from('questions').select('id').is('explanation', null).eq('needs_review', false).limit(limit);
    const ids = (qs ?? []).map((x: any) => x.id);
    const { data: have } = await db.from('ai_jobs').select('question_id').in('question_id', ids).eq('kind', 'explain');
    const skip = new Set((have ?? []).map((x: any) => x.question_id));
    const rows = ids.filter((i: string) => !skip.has(i)).map((i: string) => ({ kind: 'explain', question_id: i }));
    if (rows.length) await db.from('ai_jobs').insert(rows);
    return Response.json({ enqueued: rows.length });
  }
  if (body.action === 'run') {
    if (!active.length) return Response.json({ error: 'no AI provider configured' }, { status: 503 });
    const { data: jobs } = await db.rpc('claim_ai_jobs', { batch: Math.min(Number(body.batch) || 1, 3) });
    const results: any[] = [];
    for (const j of jobs ?? []) {
      try { const st = await runJob(j); await db.from('ai_jobs').update({ status: st, updated_at: new Date().toISOString(), last_error: null }).eq('id', j.id); results.push({ id: j.id, status: st }); }
      catch (e) {
        const exhausted = j.attempts >= j.max_attempts;
        await db.from('ai_jobs').update({ status: exhausted ? 'failed' : 'queued', last_error: (e as Error).message.slice(0, 700), updated_at: new Date().toISOString() }).eq('id', j.id);
        results.push({ id: j.id, status: exhausted ? 'failed' : 'retry', error: (e as Error).message.slice(0, 300) });
      }
    }
    return Response.json({ processed: results });
  }
  return Response.json({ error: 'unknown action', actions: ['status', 'enqueue', 'run'] }, { status: 400 });
});
