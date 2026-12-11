// Genera un HTML estático por ruta (SEO y carga inicial sin esperar JS).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, routes, person } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// URL pública: variable VITE_SITE_URL (entorno de GitHub Actions o .env.production). En esta copia: https://anabellayaelb.github.io (cuenta verificada 11/12/2026).
function envSite() {
  if (process.env.VITE_SITE_URL) return process.env.VITE_SITE_URL;
  for (const f of ['.env.production.local', '.env.production', '.env.local', '.env']) {
    const p = path.join(root, f);
    if (!fs.existsSync(p)) continue;
    const m = fs.readFileSync(p, 'utf8').match(/^\s*VITE_SITE_URL\s*=\s*["']?([^"'\n#]+)/m);
    if (m) return m[1].trim();
  }
  return 'https://anabellayaelb.github.io';
}
const SITE = envSite().replace(/\/+$/, '');
const OG_IMAGE = `${SITE}/og/ani-benadossi.png`;

// Precarga de las dos fuentes latinas que se ven arriba de todo (evita saltos de texto).
const assets = fs.readdirSync(path.join(dist, 'assets'));
const preload = ['bricolage-grotesque-latin-wght-normal', 'geist-latin-wght-normal']
  .map(n => assets.find(f => f.startsWith(n + '-') && f.endsWith('.woff2')))
  .filter(Boolean)
  .map(f => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);

for (const url of routes) {
  const { html, head } = render(url);
  let page = template.replace('<div id="root"><!--app--></div>', `<div id="root" data-path="${url}">${html}</div>`);
  if (head) {
    const canonical = SITE + (head.path === '/' ? '/' : head.path);
    page = page
      .replace(/<title>.*?<\/title>/, `<title>${esc(head.title)}</title>`)
      .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(head.description)}" />`)
      .replace('<!--head-->', [
        ...preload,
        ...(head.path === '/404' ? [] : [`<link rel="canonical" href="${canonical}" />`]),
        `<meta property="og:title" content="${esc(head.title)}" />`,
        `<meta property="og:description" content="${esc(head.description)}" />`,
        `<meta property="og:type" content="${head.path.startsWith('/casos/') ? 'article' : 'website'}" />`,
        `<meta property="og:url" content="${canonical}" />`,
        `<meta property="og:site_name" content="Ani Benadossi · Product Designer" />`,
        `<meta property="og:locale" content="es_AR" />`,
        `<meta property="og:image" content="${OG_IMAGE}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="Ani Benadossi. Ordeno productos complejos hasta que se entienden." />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${esc(head.title)}" />`,
        `<meta name="twitter:description" content="${esc(head.description)}" />`,
        `<meta name="twitter:image" content="${OG_IMAGE}" />`,
        ...(head.path === '/404' ? ['<meta name="robots" content="noindex" />'] : []),
        ...(head.path === '/' ? [`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', url: SITE + '/', ...person }).replace(/</g, '\\u003c')}</script>`] : []),
      ].join('\n    '));
  }
  const out = url === '/' ? path.join(dist, 'index.html') : url === '/404' ? path.join(dist, '404.html') : path.join(dist, url, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page);
  // GitHub Pages: además de /ruta/index.html se escribe /ruta.html con el mismo contenido,
  // para que /casos/slug (sin barra final) se sirva directo, sin redirección.
  if (url !== '/' && url !== '/404') fs.writeFileSync(path.join(dist, `${url}.html`), page);
  console.log('prerender', url);
}
console.log('SITE', SITE);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.filter(r => r !== '/404').map(r => `  <url><loc>${SITE}${r}</loc></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
