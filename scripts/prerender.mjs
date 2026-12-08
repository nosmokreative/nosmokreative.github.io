// Pré-renderiza cada rota em HTML estático (dist/<rota>/index.html) + 404.html.
// Resolve os dois problemas de React no GitHub Pages:
//  1) acesso direto a /projetos/x/ dava 404 (agora o arquivo existe);
//  2) prévia de link (WhatsApp/LinkedIn não rodam JS) agora lê title/description/og:image por case.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const base = process.env.BASE_PATH || '/';
const siteUrl = (process.env.SITE_URL || 'https://nosmokreative.github.io').replace(/\/$/, '');
const basename = base.replace(/\/$/, '');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, rotas, metaDaRota } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function head(meta) {
  const abs = (p) => `${siteUrl}${basename}/${p.replace(/^\//, '')}`;
  const linhas = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="pt_BR">`,
    `<meta property="og:site_name" content="Matheus Siqueira">`,
    `<meta property="og:title" content="${esc(meta.title)}">`,
    `<meta property="og:description" content="${esc(meta.description)}">`,
    `<meta property="og:image" content="${abs(meta.og)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ];
  if (meta.path) {
    linhas.push(`<meta property="og:url" content="${abs(meta.path)}">`, `<link rel="canonical" href="${abs(meta.path)}">`);
  } else {
    linhas.push(`<meta name="robots" content="noindex">`);
  }
  return linhas.join('\n');
}

function pagina(url) {
  const html = render(url, basename || undefined);
  return template.replace('<!--head-->', head(metaDaRota(url))).replace('<!--app-->', html);
}

for (const rota of rotas) {
  const destino = path.join(dist, rota, 'index.html');
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, pagina(rota));
  console.log('✓', rota);
}

// 404.html: o Pages serve este arquivo (status 404) para qualquer caminho inexistente.
fs.writeFileSync(path.join(dist, '404.html'), pagina('/__404__'));
console.log('✓ /404.html');

// .nojekyll: impede o Pages de rodar Jekyll e ignorar pastas que começam com "_".
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true });
