/* Pré-renderização (último passo do `npm run build`).
 *
 * O Vite gera um site que só aparece depois que o JavaScript roda. Este script pega o build do
 * servidor (dist-ssr/entry-server.js) e grava o HTML pronto dentro do dist/index.html, junto com
 * as tags de SEO do <head>. Assim o Google, o WhatsApp, o Instagram etc. leem o site inteiro já
 * no primeiro acesso, e o visitante vê a página antes do JS terminar de baixar.
 *
 * Também gera o sitemap.xml e o robots.txt com o endereço do site (VITE_SITE_URL).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, headTags, PAGES, SITE_URL } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

let html = '';
/** Troca um trecho do index.html; falha alto se o marcador sumiu (melhor que publicar sem SEO). */
const swap = (pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: o index.html não tem ${pattern}`);
  html = html.replace(pattern, () => value);
};
// Sem <link rel="preload"> da fonte de propósito: medido em 2026-12, a fonte chegando antes muda o
// serrilhado das pílulas do hero (camada própria por causa do will-change), e o ganho é pequeno.
for (const [key, page] of Object.entries(PAGES)) {
  const file = path.join(dist, page.path, 'index.html');
  html = await fs.readFile(file, 'utf8');
  // Subpáginas têm <base href="../">: os caminhos que o Vite escreveu a partir da pasta delas
  // ("../assets/...") passam a sair da raiz do site ("./assets/..."), como os do React.
  if (page.path) html = html.replace(/(<(?:script|link)\b[^>]*\b(?:src|href)=")\.\.\//g, '$1./');
  swap(/<!--app-head-->[\s\S]*?<!--\/app-head-->/, headTags(key));
  swap(/<div id="root"><\/div>/, `<div id="root">${render(key)}</div>`);
  await fs.writeFile(file, html);
  console.log(`prerender: /${page.path} (${(Buffer.byteLength(html) / 1024).toFixed(1)} kB)`);
}

const home = `${SITE_URL}/`;
const today = new Date().toISOString().slice(0, 10);

await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.values(PAGES)
  .map((p) => `  <url>\n    <loc>${home}${p.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n')}
</urlset>
`,
);

await fs.writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`,
);

await fs.rm(ssrDir, { recursive: true, force: true });

console.log(`prerender: sitemap.xml e robots.txt para ${home}`);
