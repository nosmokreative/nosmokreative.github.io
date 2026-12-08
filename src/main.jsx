import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/fonts.js';
import './styles/global.css';

// basename sem a barra final: "/" vira "", "/repo/" vira "/repo".
const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
const raiz = document.getElementById('root');

const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Páginas pré-renderizadas já trazem o HTML: só "hidratamos". Em dev (vite) o #root vem vazio.
if (raiz.hasChildNodes()) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
