// Protege a área interna (/orcamento e /app) com senha (Cloudflare Pages Functions).
// Usado por functions/orcamento/_middleware.js e functions/app/_middleware.js.
// A senha NÃO fica no código: configure a variável ORCAMENTO_SENHA em
// Cloudflare → Workers & Pages → machadofilmsweb → Settings → Variables and Secrets.
// No navegador, basta digitar a senha em um dos dois campos (usuário ou senha).

const REALM = 'Orcamentos Machado Films';

// Cabeçalhos de segurança dos apps internos (eles usam scripts embutidos no próprio HTML).
const SEGURANCA = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' data: blob:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
};

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function negar(tentou) {
  // Atrasa respostas de senha errada para dificultar tentativas em massa.
  if (tentou) await espera(1500);
  return new Response('Acesso restrito.', {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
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
    return new Response('A senha da área interna ainda não foi configurada (ORCAMENTO_SENHA).', {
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
      return negar(true);
    }
    const i = decod.indexOf(':');
    const usuario = decod.slice(0, i);
    const senhaDigitada = decod.slice(i + 1);
    // Aceita a senha em qualquer um dos dois campos da janelinha do navegador
    // (no iPhone/iPad é comum digitar a senha no campo de usuário).
    if (iguais(senhaDigitada, senha) || iguais(usuario, senha)) {
      const res = await next();
      const out = new Response(res.body, res);
      for (const [k, v] of Object.entries(SEGURANCA)) out.headers.set(k, v);
      return out;
    }
    return negar(true);
  }
  return negar(false);
}
