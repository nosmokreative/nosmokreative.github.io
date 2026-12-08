import Img from '../../components/Img.jsx';
import Lacuna from '../../components/Lacuna.jsx';
import { CaseHeader, Ficha, CaseNav } from '../../components/CaseLayout.jsx';
import './sabesp.css';

const slides = [
  ['slide-garrafas', 'Slide: 72 metros cúbicos equivalem a 72 mil garrafas de 1 litro', 'Comparação que se vê.', '72 m³ viram 72 mil garrafas de 1 litro.'],
  ['slide-morumbi', 'Slide: encher o Estádio do Morumbi em 11 segundos', 'Uma referência paulista.', 'A capacidade de drenagem vira o Morumbi cheio em 11 segundos.'],
  ['slide-motobombas', 'Slide: 18 motobombas instaladas em áreas críticas', 'Foto real, número grande.', 'A equipe em campo como prova.'],
];
const principios = [
  ['Formas orgânicas', 'As manchas coloridas da marca 50 anos emolduram cada slide.'],
  ['Um número por slide', 'Cada tela tem um protagonista, lido do fundo da sala.'],
  ['Capítulos claros', 'Resposta, colaboração, inovação, resultados e lições.'],
];

export default function Sabesp() {
  return (
    <div className="pg case-sabesp">
      <CaseHeader />
      <section className="sab-hero">
        <div aria-hidden="true" className="mancha m1" /><div aria-hidden="true" className="mancha m2" />
        <div aria-hidden="true" className="mancha m3" /><div aria-hidden="true" className="mancha m4" />
        <div className="sab-hero__txt">
          <p className="sab-rotulo">Case 04 · Apresentação institucional</p>
          <h1 className="sab-h1">Sabesp 50 anos</h1>
          <p className="sab-lead">Como contar, num palco, a resposta de uma empresa de saneamento a uma das maiores tragédias climáticas do país.</p>
        </div>
      </section>

      <section className="secao sab-ficha">
        <Ficha className="ficha--compacta" itens={[
          ['Formato', '24 slides'], ['Ocasião', <Lacuna>[PREENCHER: evento]</Lacuna>],
          ['Ano', <Lacuna>[PREENCHER]</Lacuna>], ['Papel', 'Projeto independente'],
        ]} />
      </section>

      <section className="secao">
        <div className="g2">
          <div><p className="sab-rotulo sab-ciano">O problema</p><h2 className="sab-h2">Maio de 2024. Bairros inteiros do Rio Grande do Sul debaixo d’água.</h2></div>
          <div className="sab-corpo">
            <p>Em Porto Alegre e em Canoas, a água ficou parada sobre bairros inteiros por semanas. Sem drenagem, não havia limpeza, abastecimento nem volta para casa.</p>
            <p>A Sabesp, de São Paulo, entrou na operação de socorro com equipes e equipamentos. Depois, precisou mostrar o que fez, e por quê, para um público que não é técnico.</p>
          </div>
        </div>
      </section>

      <div className="faixa sab-claro">
        <section className="secao">
          <p className="sab-rotulo sab-azul">A resposta</p>
          <h2 className="sab-h2">Bombas da crise hídrica de São Paulo, agora a serviço do Sul.</h2>
          <div className="g3 sab-nums">
            <div className="sab-num sab-num--ciano"><div>18</div><p>bombas flutuantes de cerca de 10 toneladas cada, levadas por aviões da FAB e carretas do Exército</p></div>
            <div className="sab-num sab-num--branco"><div>2 mil L/s</div><p>de capacidade de drenagem por equipamento</p></div>
            <div className="sab-num sab-num--amarelo"><div>14</div><p>equipes de eletromecânica recompondo elevatórias de água pluvial e esgoto</p></div>
          </div>
          <p className="nota sab-fonte">Fontes: Gazeta do Povo e Sabesp, maio de 2024. As bombas já tinham sido usadas na crise hídrica de São Paulo, em 2014/15.</p>
        </section>
      </div>

      <section className="secao">
        <div className="g2">
          <div><p className="sab-rotulo sab-ciano">Por que uma apresentação</p><h2 className="sab-h2">Dado técnico não emociona plateia.</h2></div>
          <p className="sab-corpo"><Lacuna>[PREENCHER: o evento, quem estava na plateia e o objetivo da Sabesp.]</Lacuna> O desafio era transformar metros cúbicos, motobombas e inversores de frequência numa história que qualquer pessoa entendesse em segundos.</p>
        </div>
      </section>

      <div className="faixa sab-ciano-bg">
        <section className="secao">
          <p className="sab-rotulo sab-escuro">A comunicação</p>
          <h2 className="sab-h2 sab-branco">Números com escala humana, na linguagem dos 50 anos.</h2>
          <div className="sab-slides">
            {slides.map(([f, alt, t, d]) => (
              <figure key={f}><Img src={`img/sabesp/${f}.webp`} alt={alt} /><figcaption><strong>{t}</strong> {d}</figcaption></figure>
            ))}
          </div>
          <div className="g3 sab-princ">
            {principios.map(([t, d]) => <div key={t}><div>{t}</div><p>{d}</p></div>)}
          </div>
        </section>
      </div>

      <section className="secao">
        <div className="g2">
          <div><p className="sab-rotulo sab-ciano">Meu papel</p><h2 className="sab-h2">Roteiro visual e design dos 24 slides.</h2></div>
          <p className="sab-corpo"><Lacuna>[PREENCHER: o que você fez — roteiro, hierarquia dos dados, comparações, aplicação da marca.]</Lacuna></p>
        </div>
      </section>

      <CaseNav slug="sabesp" />
    </div>
  );
}
