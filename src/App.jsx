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
