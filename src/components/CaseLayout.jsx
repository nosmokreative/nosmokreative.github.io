import { Link } from 'react-router-dom';
import { vizinhos } from '../content/projetos.js';

export function CaseHeader() {
  return (
    <header className="case-header">
      <Link to="/" className="case-header__nome">Matheus Siqueira</Link>
      <Link to="/#projetos" className="case-header__voltar case-nav__ant"><span className="seta" aria-hidden="true">←</span> Todos os projetos</Link>
    </header>
  );
}

export function Abertura({ rotulo, selo, titulo, frase, tituloClass = '', children }) {
  return (
    <>
      <div className="abertura__linha">
        <p className="rotulo rotulo--cinza">{rotulo}</p>
        {selo}
      </div>
      <h1 className={`case-h1 ${tituloClass}`}>{titulo}</h1>
      <p className="case-lead">{frase}</p>
      {children}
    </>
  );
}

export function Ficha({ itens, className = '' }) {
  return (
    <dl className={`ficha ${className}`}>
      {itens.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CaseNav({ slug }) {
  const { anterior, proximo, indice } = vizinhos(slug);
  const ultimo = proximo.n === '01';
  return (
    <nav className="case-nav" aria-label="Navegação entre cases">
      <Link to={indice === 0 ? '/' : `/projetos/${anterior.slug}/`} className="case-nav__ant">
        <span className="seta" aria-hidden="true">←</span> {indice === 0 ? 'Todos os projetos' : anterior.titulo}
      </Link>
      <Link to={`/projetos/${proximo.slug}/`}>
        {ultimo ? 'Voltar ao primeiro' : 'Próximo'}: {proximo.titulo} <span className="seta" aria-hidden="true">→</span>
      </Link>
    </nav>
  );
}

export function Secao({ rotulo, cor, titulo, children, className = '', tituloClass = '' }) {
  return (
    <section className={`secao ${className}`}>
      {rotulo && <p className="rotulo" style={cor ? { color: cor } : undefined}>{rotulo}</p>}
      {titulo && <h2 className={`h2 ${tituloClass}`}>{titulo}</h2>}
      {children}
    </section>
  );
}
