// Protege /orcamento com senha (Cloudflare Pages Functions).
// A senha NÃO fica no código: configure a variável ORCAMENTO_SENHA em
// Cloudflare → Workers & Pages → machadofilmsweb → Settings → Variables and Secrets.
// No navegador, basta digitar a senha em um dos dois campos (usuário ou senha).

const REALM = 'Orcamentos Machado Films';

function negar() {
  return new Response('Acesso restrito.', {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
      'Cache-Control': 'no-store',
    },
  });
}

// Comparação em tempo constante, para não vazar a senha pelo tempo de resposta.
function iguais(a, b) {
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  let diff = ea.length ^ eb.length;
  for (let i = 0; i < Math.max(ea.length, eb.length); i++) diff |= (ea[i] ?? 0) ^ (eb[i] ?? 0);
  return diff === 0;
}

export async function onRequest({ request, env, next }) {
  const senha = env.ORCAMENTO_SENHA;
  if (!senha) {
    return new Response('A senha do /orcamento ainda não foi configurada (ORCAMENTO_SENHA).', {
      status: 503,
      headers: { 'Cache-Control': 'no-store' },
    });
  }

  const auth = request.headers.get('Authorization') || '';
  const [tipo, valor] = auth.split(' ');
  if (tipo === 'Basic' && valor) {
    let decod = '';
    try {
      decod = new TextDecoder().decode(Uint8Array.from(atob(valor), (c) => c.charCodeAt(0)));
    } catch {
      return negar();
    }
    const i = decod.indexOf(':');
    const usuario = decod.slice(0, i);
    const senhaDigitada = decod.slice(i + 1);
    // Aceita a senha em qualquer um dos dois campos da janelinha do navegador
    // (no iPhone/iPad é comum digitar a senha no campo de usuário).
    if (iguais(senhaDigitada, senha) || iguais(usuario, senha)) {
      const res = await next();
      const out = new Response(res.body, res);
      out.headers.set('Cache-Control', 'no-store');
      out.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return out;
    }
  }
  return negar();
}
