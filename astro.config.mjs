import { defineConfig } from 'astro/config';

// Endereço oficial do site (usado em canonical, sitemap e dados para o Google).
// Quando o domínio próprio estiver apontado, defina SITE_URL no Cloudflare
// (Settings → Variables) ou troque o valor padrão abaixo.
const SITE_URL = process.env.SITE_URL || 'https://machadofilmsweb.pages.dev';

export default defineConfig({
  site: SITE_URL,
  build: { inlineStylesheets: 'never' },
  // Scripts sempre em arquivos próprios (permite uma política de segurança sem scripts inline)
  vite: { build: { assetsInlineLimit: 0 } },
});
