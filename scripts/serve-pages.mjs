// Servidor local que imita o GitHub Pages: pasta → index.html, pasta sem "/" → 301, inexistente → 404.html (status 404).
// Uso: npm run preview  (depois de npm run build). Respeita BASE_PATH igual ao build.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const base = process.env.BASE_PATH || '/';
const porta = Number(process.env.PORT || 4173);
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf', '.svg': 'image/svg+xml', '.json': 'application/json' };

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const enviar = (status, arquivo) => {
    res.writeHead(status, { 'content-type': tipos[path.extname(arquivo)] || 'application/octet-stream' });
    fs.createReadStream(arquivo).pipe(res);
  };
  const nao = () => enviar(404, path.join(dist, '404.html'));
  if (!url.startsWith(base)) return nao();
  const rel = url.slice(base.length);
  const alvo = path.join(dist, rel);
  if (!alvo.startsWith(dist)) return nao();
  if (fs.existsSync(alvo) && fs.statSync(alvo).isDirectory()) {
    if (!url.endsWith('/')) { res.writeHead(301, { location: url + '/' }); return res.end(); }
    const idx = path.join(alvo, 'index.html');
    return fs.existsSync(idx) ? enviar(200, idx) : nao();
  }
  if (fs.existsSync(alvo)) return enviar(200, alvo);
  nao();
}).listen(porta, () => console.log(`Simulando GitHub Pages em http://localhost:${porta}${base}`));
