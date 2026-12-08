import { SITE, metaCases, projetos } from './projetos.js';

// Rotas que o build pré-renderiza. Cada uma vira uma pasta com index.html.
export const rotas = ['/', ...projetos.map((p) => `/projetos/${p.slug}/`)];

export function metaDaRota(pathname) {
  const m = pathname.match(/^\/projetos\/([^/]+)\/?$/);
  if (m && metaCases[m[1]]) {
    return { ...metaCases[m[1]], og: `img/${m[1]}/og.jpg`, path: `/projetos/${m[1]}/` };
  }
  if (pathname === '/' || pathname === '') {
    return { title: SITE.titulo, description: SITE.descricao, og: 'img/og.jpg', path: '/' };
  }
  return { title: `Página não encontrada | ${SITE.nome}`, description: SITE.descricao, og: 'img/og.jpg', path: null };
}
