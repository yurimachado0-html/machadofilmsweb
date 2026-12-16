// Armazenamento sincronizado dos apps internos (KV do Cloudflare, variável ORC_KV).
// Cada coleção é uma lista de itens { id, atualizado, ... }; exclusões são { id, deleted: true, atualizado }.

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

// Para cada id fica a versão com "atualizado" mais recente.
export function juntar(a, b) {
  const m = new Map();
  for (const q of [...a, ...b]) {
    if (!q || typeof q.id !== 'string' || q.id.length > 64) continue;
    const atual = m.get(q.id);
    if (!atual || (Number(q.atualizado) || 0) >= (Number(atual.atualizado) || 0)) m.set(q.id, q);
  }
  return [...m.values()];
}

async function ler(env, key) {
  const raw = await env.ORC_KV.get(key);
  try { return raw ? JSON.parse(raw) : []; } catch { return []; }
}

export async function getColecao(env, key) {
  if (!env.ORC_KV) return json({ error: 'sem-armazenamento' }, 503);
  return json({ items: await ler(env, key), at: Date.now() });
}

export async function putColecao(request, env, key) {
  if (!env.ORC_KV) return json({ error: 'sem-armazenamento' }, 503);
  if (Number(request.headers.get('Content-Length') || 0) > 5_000_000) return json({ error: 'grande-demais' }, 413);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'json-invalido' }, 400); }
  if (!body || !Array.isArray(body.items)) return json({ error: 'formato-invalido' }, 400);
  const merged = juntar(await ler(env, key), body.items);
  await env.ORC_KV.put(key, JSON.stringify(merged));
  return json({ items: merged, at: Date.now() });
}
