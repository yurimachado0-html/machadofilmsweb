// Sincroniza os orçamentos da calculadora entre aparelhos.
// Protegido pela senha de functions/orcamento/_middleware.js.
// Requer um KV namespace ligado ao projeto com o nome de variável ORC_KV
// (Cloudflare → Workers & Pages → machadofilmsweb → Settings → Bindings).

const KEY = 'orcamentos-v1';
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

// Junta duas listas: para cada id fica a versão com "atualizado" mais recente.
// Exclusões chegam como { id, deleted: true, atualizado } e também vencem por data.
function juntar(a, b) {
  const m = new Map();
  for (const q of [...a, ...b]) {
    if (!q || typeof q.id !== 'string' || q.id.length > 64) continue;
    const atual = m.get(q.id);
    if (!atual || (Number(q.atualizado) || 0) >= (Number(atual.atualizado) || 0)) m.set(q.id, q);
  }
  return [...m.values()];
}

async function ler(env) {
  const raw = await env.ORC_KV.get(KEY);
  try { return raw ? JSON.parse(raw) : []; } catch { return []; }
}

export async function onRequestGet({ env }) {
  if (!env.ORC_KV) return json({ error: 'sem-armazenamento' }, 503);
  return json({ quotes: await ler(env), at: Date.now() });
}

export async function onRequestPut({ request, env }) {
  if (!env.ORC_KV) return json({ error: 'sem-armazenamento' }, 503);
  const tamanho = Number(request.headers.get('Content-Length') || 0);
  if (tamanho > 5_000_000) return json({ error: 'grande-demais' }, 413);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'json-invalido' }, 400); }
  if (!body || !Array.isArray(body.quotes)) return json({ error: 'formato-invalido' }, 400);
  const merged = juntar(await ler(env), body.quotes);
  await env.ORC_KV.put(KEY, JSON.stringify(merged));
  return json({ quotes: merged, at: Date.now() });
}
