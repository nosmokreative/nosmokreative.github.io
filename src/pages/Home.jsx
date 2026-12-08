import { useState } from 'react';
import { Link } from 'react-router-dom';
import Img, { asset } from '../components/Img.jsx';
import Lacuna from '../components/Lacuna.jsx';
import { projetos, SITE } from '../content/projetos.js';
import { experiencia, formacao } from '../content/home.js';
import './home.css';

const L = (t) => (t.startsWith('[') ? <Lacuna>{t}</Lacuna> : t);

export default function Home() {
  const [sel, setSel] = useState(0);
  const atual = projetos[sel];
  return (
    <div className="pg home">
      <header className="home-header">
        <a href="#top" className="home-header__nome">Matheus Siqueira</a>
        <span>Portfólio 2026</span>
      </header>

      <section id="top" className="home-abertura">
        <div className="home-dados">
          <span>Diretor de Arte Sênior</span><span>São Paulo, BR</span><span>Direção de arte + growth</span><span>Desde 2016</span>
        </div>
        <h1 className="home-nome">Matheus<br />Siqueira<span className="ponto">.</span></h1>
        <div className="home-cols home-intro">
          <p className="home-serif">Desenho peças <em>e o caminho</em> que elas percorrem.</p>
          <p>Marca, campanha, landing page, e-mail e relatório. Trabalho no ponto onde direção de arte e marketing de performance se encontram.</p>
          <p>Hoje na UOL EdTech. Antes, Grupo Hiper Saúde e G4 Educação. Em paralelo, marcas para pequenos negócios no Brasil e fora.</p>
        </div>
      </section>

      <section id="projetos" className="home-bloco">
        <div className="home-titulo"><h2>Índice de projetos</h2><span>{String(projetos.length).padStart(2, '0')}</span></div>
        <div className="idx">
          <div>
            <div className="row row--hd" aria-hidden="true"><span>Nº</span><span>Projeto</span><span>Tipo</span><span>Contexto</span><span>Ano</span></div>
            {projetos.map((p, i) => (
              <div key={p.slug} className="idx__item">
                <button type="button" className="row" aria-expanded={i === sel} onClick={() => setSel(i)}>
                  <span className={`row__n ${i === sel ? 'is-on' : ''}`}>{p.n}</span>
                  <span className="row__titulo">{p.titulo}</span>
                  <span className="row__meta">{p.tipo}</span>
                  <span className="row__meta">{p.ctx}</span>
                  <span className="row__meta row__ano">{L(p.ano)}</span>
                </button>
                {i === sel && (
                  <div className="thumb">
                    <Img src={p.capa} alt={p.alt} className="img-r" />
                    <p>{p.desc}</p>
                    <Link to={`/projetos/${p.slug}/`} className="abrir">Abrir case →</Link>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="prev">
            <div className="prev__img" style={{ background: atual.bg }}>
              <Img src={atual.capa} alt={atual.alt} eager={sel === 0} />
            </div>
            <p className="prev__desc">{atual.desc}</p>
            <Link to={`/projetos/${atual.slug}/`} className="abrir">Abrir case →</Link>
          </div>
        </div>
      </section>

      <section id="sobre" className="home-faixa">
        <div className="home-bloco">
          <div className="home-titulo home-titulo--escuro"><span>Como eu trabalho</span><span>03 princípios</span></div>
          <div className="home-cols home-principios">
            {[
              ['i.', 'Começo pela dor', 'Pesquisa com cliente, balcão e time antes do primeiro rabisco.'],
              ['ii.', 'Desenho o caminho todo', 'A peça, a página que ela leva e o e-mail que vem depois.'],
              ['iii.', 'Mudo pelo resultado', 'Lead e conversão decidem a próxima versão, não o gosto.'],
            ].map(([n, t, d]) => (
              <div key={n}><div className="romano">{n}</div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="experiencia" className="home-bloco">
        <div className="home-titulo"><h2>Trajetória</h2><span>2016 — hoje</span></div>
        <div className="barra" aria-hidden="true">
          {[...experiencia].reverse().map((e) => <span key={e.empresa} style={{ flex: e.peso, background: e.cor }} />)}
        </div>
        <ul className="exp">
          {experiencia.map((e) => (
            <li key={e.empresa}>
              <span className="exp__cor" style={{ background: e.cor }} />
              <div className="exp__linha">
                <div><div className="exp__empresa">{e.empresa}</div><div className="exp__desc">{e.cargo} · {e.desc}</div></div>
                <div className="exp__periodo">{e.periodo}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="formacao" className="home-bloco home-bloco--sem-topo">
        <div className="home-titulo"><h2>Formação</h2></div>
        <ul className="formacao">
          {formacao.map((f) => (
            <li key={f.curso}><div className="formacao__curso">{L(f.curso)}</div><div className="formacao__inst">{L(f.inst)}</div></li>
          ))}
        </ul>
      </section>

      <footer className="home-rodape">
        <div className="home-rodape__in">
        <span>© 2026 Matheus Siqueira</span>
        <div>
          {SITE.linkedin.startsWith('[') ? <Lacuna>LinkedIn</Lacuna> : <a href={SITE.linkedin}>LinkedIn</a>}
          <a href={SITE.behance}>Behance</a>
          <a href={asset(SITE.curriculo)}>Currículo (PDF)</a>
        </div>
        </div>
      </footer>
    </div>
  );
}
