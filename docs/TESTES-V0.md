# V0 — problemas de React no GitHub Pages e como ficaram

Testado em 08/12/2026 com Playwright (Chromium), servidor local que imita o Pages, larguras 390 px e 1440 px, nas 7 páginas, com base `/` e com base `/portfolio-teste/`.

| # | Problema | Solução no V0 | Resultado |
|---|---|---|---|
| 1 | Acesso direto a `/projetos/x/` dá 404 (o Pages só conhece arquivos) | Pré-render: o build gera `dist/projetos/x/index.html` para cada case (`scripts/prerender.mjs`). Sem HashRouter, sem gambiarra de redirect | ✅ 200 em todas as rotas, nas duas bases |
| 2 | URL sem barra final (`/projetos/sabesp`) | O Pages redireciona pasta → pasta/; as rotas do React aceitam os dois | ✅ 301 → 200 |
| 3 | Endereço que não existe | `404.html` pré-renderizado com a página "não encontrada" (título próprio, `noindex`) | ✅ status 404 + página do site |
| 4 | Prévia de link (WhatsApp/LinkedIn não rodam JS) | Cada HTML sai com `title`, `description`, `og:*` e `og.jpg` 1200×630 próprios do case | ✅ no HTML bruto. ⏳ Testar de verdade só depois do deploy (colar o link no WhatsApp / LinkedIn Post Inspector) |
| 5 | Base path (`/` no repo de usuário × `/repo/` no repo de projeto) | `BASE_PATH` no build; `Img` e o roteador usam `import.meta.env.BASE_URL`; o workflow pega o valor certo do `configure-pages` | ✅ funciona nas duas bases |
| 6 | Hidratação (HTML do servidor ≠ React no navegador quebra a página) | Estado inicial igual nos dois lados; nada de `window`/data no render | ✅ zero erro ou aviso no console |
| 7 | Navegação no cliente (clique sem recarregar, voltar do navegador, título da aba, topo da página) | `react-router` + efeito que troca o título e rola para o topo/âncora | ✅ home → case, loop 06 → 01, botão voltar |
| 8 | Pasta `_` ignorada pelo Jekyll do Pages | `.nojekyll` no `dist/` | ✅ gerado no build |
| 9 | Mobile quebrado com `vw` (problema do canvas) | Container query no wrapper `.pg` + unidades `cqi` | ✅ sem rolagem lateral a 390 px em nenhuma página |
| 10 | Fontes do Google (privacidade, peso) | Inter, Instrument Serif e Sora auto-hospedadas via `@fontsource` (OFL) | ✅ sem chamada externa |
| 11 | Imagens pesadas / salto de layout | WebP ≤ 1600 px, `width/height` automáticos, `loading="lazy"` menos a primeira | ✅ todas ≤ 300 KB (maior: 71 KB) |
| 12 | Embed do Figma | Componente pronto; carrega o iframe só ao tocar | ⏳ falta o link público do protótipo |

## Não testado aqui (fazer depois do 1º deploy)
- Lighthouse mobile ≥ 90 (rodar no Chrome do seu computador em `https://nosmokreative.github.io`).
- Prévia real no WhatsApp e no LinkedIn.
- Safari iOS (container queries são suportadas desde o iOS 16).

## Peso do build
JS 211 KB (66 KB gzip) · CSS 36 KB (7 KB gzip) · imagens 1,4 MB no total, carregadas sob demanda.
