// /app/api/<colecao> — sincroniza os dados dos apps internos entre aparelhos.
import { getColecao, putColecao, json } from '../../../lib/sync-store.js';

const COLECOES = { checklists: 'checklists-v1', kits: 'kits-v1' };

const chave = (params) => COLECOES[params.colecao];

export async function onRequestGet({ env, params }) {
  const key = chave(params);
  return key ? getColecao(env, key) : json({ error: 'colecao-desconhecida' }, 404);
}

export async function onRequestPut({ request, env, params }) {
  const key = chave(params);
  return key ? putColecao(request, env, key) : json({ error: 'colecao-desconhecida' }, 404);
}
