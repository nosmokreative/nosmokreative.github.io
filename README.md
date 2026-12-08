# Portfólio Matheus Siqueira — V0

React 18 + Vite 5, **pré-renderizado** para o GitHub Pages. Porta fiel do canvas "Portfólio Matheus Siqueira — proposta visual": home + 6 cases, mobile first, breakpoint único de 900px por container query.

## Comandos

```bash
npm install
npm run dev            # desenvolvimento em http://localhost:5173
npm run build          # gera dist/ (uma pasta com index.html por rota + 404.html)
npm run preview        # serve dist/ imitando o GitHub Pages (301 sem barra, 404.html com status 404)
npm run check:lacunas  # lista tudo marcado [PREENCHER]/[VALOR]/[CRIAR]/[CONFERIR]/V1
npm run check:imagens  # nenhuma imagem > 300 KB; avisa as de baixa resolução
```

Testar como repo de projeto (ex.: `nosmokreative/portfolio-teste`):

```bash
BASE_PATH=/portfolio-teste/ npm run build && BASE_PATH=/portfolio-teste/ npm run preview
```

## Publicar

1. Crie o repo `nosmokreative/nosmokreative.github.io` (URL final `https://nosmokreative.github.io`).
2. `git remote add origin https://github.com/nosmokreative/nosmokreative.github.io.git && git push -u origin main`
3. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Cada push na `main` roda `.github/workflows/deploy.yml` (build + publicação). O base path é detectado sozinho.

## Estrutura

```
src/
  content/projetos.js     ordem, slug, dados do índice e da prévia de link de cada case
  content/home.js         trajetória e formação
  content/meta.js         rotas pré-renderizadas + title/description/og por rota
  content/imagens.json    largura/altura de cada imagem (evita salto de layout)
  components/             Img (base path + lazy), CaseLayout (header, abertura, ficha, nav), FigmaEmbed, Lacuna
  pages/Home.jsx          home
  pages/cases/*.jsx       um componente por case (narrativa própria, D14) + CSS do case
  styles/global.css       tokens do design system + grades por container query
public/img/{slug}/        imagens WebP + og.jpg 1200×630 por case
scripts/prerender.mjs     gera o HTML estático de cada rota
scripts/serve-pages.mjs   simulador local do GitHub Pages
```

Regras: slug não muda depois de publicado; não inventar número, data, cliente nem cargo (fica `[PREENCHER]`).

Ver `docs/TESTES-V0.md` (o que foi testado da stack) e `docs/V1.md` (o que trava o lançamento).
