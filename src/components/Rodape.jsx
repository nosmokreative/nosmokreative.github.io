import Lacuna from './Lacuna.jsx';
import { asset } from './Img.jsx';
import { SITE } from '../content/projetos.js';

// Rodapé de todas as páginas: nome grande (eco da abertura da home) + os mesmos 3 links.
export default function Rodape() {
  return (
    <footer className="rodape">
      <p className="rodape__nome" aria-hidden="true">Matheus Siqueira<span className="ponto">.</span></p>
      <div className="rodape__in">
        <span>© 2026 Matheus Siqueira</span>
        <nav className="rodape__links" aria-label="Contato">
          {SITE.linkedin.startsWith('[') ? <Lacuna>LinkedIn</Lacuna> : <a href={SITE.linkedin}>LinkedIn</a>}
          <a href={SITE.behance}>Behance</a>
          <a href={asset(SITE.curriculo)}>Currículo (PDF)</a>
        </nav>
      </div>
    </footer>
  );
}
