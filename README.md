# Machado Films — site

Site da Machado Films, produtora audiovisual em Ijuí, RS.
Feito com [Astro](https://astro.build), hospedado no Cloudflare Pages.

## Onde mudar o conteúdo

Quase tudo o que muda fica em **`src/data/site.ts`**:

- número do WhatsApp e mensagem padrão
- link do Instagram
- ID do showreel no Vimeo (topo do site)
- trabalhos do carrossel, serviços, etapas do processo
- reels (IDs do Vimeo) e logos de clientes (arquivos em `public/clientes/`)

## Rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera o site final em dist/
```

## Publicação (Cloudflare Pages)

- Framework: Astro
- Comando de build: `npm run build`
- Pasta de saída: `dist`

Cada envio para a branch `main` atualiza o site automaticamente.

## Calculadora de orçamentos (/orcamento)

A página `/orcamento` é a calculadora interna de orçamentos (`public/orcamento/index.html`).
Ela tem duas camadas de senha:

1. **Senha do site** (protege a página): definida na variável `ORCAMENTO_SENHA`
   no Cloudflare Pages → Settings → Variables and Secrets. Verificada em
   `functions/orcamento/_middleware.js`. Sem essa variável, a página fica bloqueada.
2. **Senha do app** (protege os orçamentos salvos naquele navegador): criada no
   primeiro acesso, dentro da própria calculadora.

Os orçamentos ficam salvos no navegador de cada aparelho (não vão para servidor).

## SEO e segurança

- Dados da empresa para o Google: `BUSINESS` em `src/data/site.ts` (mantenha igual ao Google Perfil da Empresa).
- Perguntas frequentes (aparecem no site e no Google): `faq` em `src/data/site.ts`.
- `robots.txt` e `sitemap.xml` são gerados em `src/pages/`. Página nova pública → adicione em `sitemap.xml.ts`.
- Endereço oficial: variável `SITE_URL` (Cloudflare → Settings → Variables). Padrão: machadofilmsweb.pages.dev.
- Cabeçalhos de segurança: `public/_headers` (site) e `functions/orcamento/_middleware.js` (calculadora).
- Dependabot avisa sobre atualizações de segurança das bibliotecas.

## Área interna (/app)

- `/app/` — hub dos apps internos (fonte: `apps/hub.html` no ambiente do Claude, publicado em `public/app/index.html`).
- `/app/checklist/` — checklist de material para eventos (ida e volta, modelos de kit).
- `/orcamento/` — calculadora de orçamentos.
- A senha (variável `ORCAMENTO_SENHA`) protege `/app` e `/orcamento` — ver `lib/auth.js`.
- Sincronização entre aparelhos: KV do Cloudflare ligado ao projeto com o nome `ORC_KV`
  (Settings → Bindings → KV namespace). APIs: `/orcamento/api/orcamentos` e `/app/api/<checklists|kits>`.
