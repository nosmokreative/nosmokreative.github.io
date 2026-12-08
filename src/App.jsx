import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import CasePage from './pages/CasePage.jsx';
import NotFound from './pages/NotFound.jsx';
import { metaDaRota } from './content/meta.js';

// Ao navegar no cliente: atualiza o título, volta ao topo (ou rola até a âncora).
function EfeitosDeRota() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = metaDaRota(pathname).title;
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  // Entrada ao rolar: seções abaixo da dobra surgem quando chegam na tela (uma vez só).
  // Não age com "reduzir movimento" nem sem IntersectionObserver; o HTML pré-renderizado já vem visível.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.dataset.revelar = 'dentro';
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    const quadro = requestAnimationFrame(() => {
      for (const el of document.querySelectorAll('.secao, .home-bloco, .barra, .rodape')) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
        el.dataset.revelar = 'fora';
        io.observe(el);
      }
    });
    return () => { cancelAnimationFrame(quadro); io.disconnect(); };
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <EfeitosDeRota />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projetos/:slug/" element={<CasePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
