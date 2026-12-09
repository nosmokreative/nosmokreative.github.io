import { useState } from 'react';
import Img from '../../components/Img.jsx';
import Lacuna from '../../components/Lacuna.jsx';
import { CaseHeader, Abertura, Ficha, CaseNav, Secao } from '../../components/CaseLayout.jsx';
import './suprahealth.css';

const views = {
  omega: { img: 'img/suprahealth/omega-3.webp', bg: '#F5C400', label: 'Ômega 3' },
  unhas: { img: 'img/suprahealth/unhas-cabelos.webp', bg: '#F2867E', label: 'Unhas & Cabelos' },
};
const comp = [
  ['Destaque', 'Fórmula e miligramagem', 'O benefício para o cliente'],
  ['Cor', 'A cor da marca em toda a linha', 'Uma cor para cada necessidade'],
  ['Estilo', 'Rótulo carregado, muita informação técnica', 'Flat, com respiro e hierarquia'],
  ['Na gôndola', 'Produtos parecidos entre si', 'Linha que se lê de longe, por cor'],
];
const cores = [
  ['Ômega 3', '#F5C400', '#1A1A1A'], ['A-Z', '#F39A1E', '#1A1A1A'], ['Mulher', '#E8559A', '#1A1A1A'],
  ['Energia & Equilíbrio', '#E8382C', '#FFFFFF'], ['Imunidade', '#F2651F', '#1A1A1A'], ['Ossos mais fortes', '#2ED3D9', '#1A1A1A'],
  ['Na sua melhor idade', '#A45BE0', '#FFFFFF'], ['Homem', '#1F6FE0', '#FFFFFF'], ['Unhas & Cabelos', '#F2867E', '#1A1A1A'],
];

export default function Suprahealth() {
  const [v, setV] = useState('omega');
  return (
    <div className="pg case-supra">
      <CaseHeader />
      <section className="abertura">
        <Abertura rotulo="Case 03 · Reposicionamento e embalagem" titulo="SupraHealth"
          frase="Uma linha de suplementos que se perdia na prateleira ganhou um sistema de cor e uma leitura que vende o benefício, não a fórmula." />
      </section>

      <section className="secao">
        <Img src="img/suprahealth/linha-completa.webp" alt="Linha completa SupraHealth: frascos e cartuchos em nove cores" eager className="img-r" />
        <Ficha className="ficha--sem-topo" itens={[
          ['Contexto', 'Grupo Hiper Saúde'], ['Entrega', 'Rótulo e cartucho · 9 linhas'],
          ['Ano', <Lacuna>[PREENCHER]</Lacuna>], ['Papel', 'Direção de arte'],
        ]} />
      </section>

      <section className="secao">
        <div className="g2 alinha-centro">
          <div>
            <p className="rotulo">O problema</p>
            <h2 className="h2">Quatro embalagens iguais, nenhuma dizendo para que serve.</h2>
            <p className="corpo">A linha antiga era branca, cheia de informação técnica e com o mesmo peso visual em todos os produtos. No PDV, o cliente não sabia qual escolher.</p>
          </div>
          <figure>
            <Img src="img/suprahealth/antes.webp" alt="Embalagens antigas SupraHealth: A-Z, Homem, Mulher e 50+" className="img-r fundo-branco" />
            <figcaption>Antes</figcaption>
          </figure>
        </div>
      </section>

      <Secao rotulo="O mercado" titulo="Uma categoria em alta, com prateleiras que falam a mesma língua.">
        <div className="g3 mt-40">
          <div className="card"><div className="big">R$ 7,6 bi</div><p>faturamento de suplementos no Brasil em 2025</p></div>
          <div className="card"><div className="big">+15%</div><p>de crescimento no ano</p></div>
          <div className="card"><div className="big">6 em 10</div><p>brasileiros usam algum suplemento</p></div>
        </div>
        <p className="nota">Fontes: BRASNUTRI/Euromonitor (2025) e ABIAD</p>
        <div className="cmp-tabela" role="table" aria-label="Padrão da categoria comparado à SupraHealth">
          <div className="cmp cmp--hd" role="row"><div role="columnheader" /><div role="columnheader">Padrão da categoria</div><div role="columnheader" className="cor-destaque">SupraHealth</div></div>
          {comp.map(([k, a, b]) => (
            <div className="cmp" role="row" key={k}><div role="rowheader" className="cmp__k">{k}</div><div role="cell" className="cmp__a">{a}</div><div role="cell">{b}</div></div>
          ))}
        </div>
        <p className="nota"><Lacuna>[CONFERIR: leitura de gôndola feita para o projeto]</Lacuna></p>
      </Secao>

      <div className="faixa fundo-sup">
        <Secao rotulo="O briefing" titulo="O que foi pedido">
          <ol className="g3 briefing">
            <li className="card card--borda"><span>01</span><p>Ser <strong>atraente e se destacar</strong> no PDV</p></li>
            <li className="card card--borda"><span>02</span><p>Descrever o <strong>ganho</strong>, não a fórmula</p></li>
            <li className="card card--borda"><span>03</span><p><strong>Valor percebido maior</strong> pelo mesmo preço</p></li>
            <li className="card card--borda"><span>04</span><p>Visual <strong>mais flat</strong>, informação clara</p></li>
            <li className="card card--borda"><span>05</span><p>Trabalhar a marca do <strong>Grupo Hiper Saúde</strong></p></li>
          </ol>
        </Secao>
      </div>

      <section className="secao">
        <div className="g2 alinha-centro">
          <div className="viewer" style={{ background: views[v].bg }}>
            <Img src={views[v].img} alt={`Frasco e cartucho SupraHealth ${views[v].label}`} />
            <span className="viewer__tag">Visualizador 3D · <Lacuna>V1: modelo .glb</Lacuna></span>
          </div>
          <div>
            <p className="rotulo">Em 3D</p>
            <h2 className="h2">Frasco e cartucho pensados juntos.</h2>
            <p className="corpo">A cor ocupa o cartucho inteiro e volta no rótulo. O nome do benefício fica em destaque nas duas faces, e a marca desce para a lateral.</p>
            <div className="viewer__opts">
              {Object.entries(views).map(([k, o]) => (
                <button key={k} type="button" className="botao" aria-pressed={k === v} style={{ borderColor: k === v ? 'var(--texto)' : 'var(--linha-3)' }} onClick={() => setV(k)}>{o.label}</button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Secao rotulo="Sistema de cor" titulo="Uma cor para cada benefício">
        <ul className="swatches">
          {cores.map(([nome, hex, fg]) => (
            <li key={nome} style={{ background: hex, color: fg }}><span className="swatch__nome">{nome}</span><span className="swatch__hex">{hex}</span></li>
          ))}
        </ul>
        <p className="nota">Cores aproximadas, tiradas dos mockups</p>
      </Secao>

      <div className="faixa fundo-sup">
        <Secao rotulo="O ganho em primeiro lugar" titulo="O cliente não pergunta o que tem dentro. Pergunta para que serve.">
          <p className="corpo corpo--18">Essa dor não veio de suposição. Foi mapeada em pesquisas internas com colaboradores do grupo e com a equipe de balcão de mais de 1.000 lojas da rede, quem ouve a dúvida do consumidor todos os dias.</p>
          <div className="g3 mt-48">
            <div className="passo"><div className="passo__n">01 · Escuta</div><div className="passo__t">+1.000 lojas ouvidas</div><p>Pesquisa com colaboradores e balconistas sobre como o cliente escolhe um suplemento.</p></div>
            <div className="passo"><div className="passo__n">02 · Padrão</div><div className="passo__t">A dúvida é o benefício</div><p><Lacuna>[PREENCHER: a frase ou dado que mais apareceu na pesquisa.]</Lacuna></p></div>
            <div className="passo"><div className="passo__n">03 · Decisão</div><div className="passo__t">Benefício vira título</div><p>"Unhas &amp; Cabelos" lido antes da composição, que continua no rótulo, só que depois.</p></div>
          </div>
          <div className="g2 mt-56">
            <figure><Img src="img/suprahealth/antes.webp" alt="Embalagem antiga com fórmula em destaque" className="img-r fundo-branco" /><figcaption>Antes: a fórmula fala primeiro</figcaption></figure>
            <figure><Img src="img/suprahealth/unhas-cabelos.webp" alt="Nova embalagem com o benefício em destaque" className="img-r" /><figcaption>Depois: o benefício fala primeiro</figcaption></figure>
          </div>
        </Secao>
      </div>

      <Secao rotulo="Resultado" titulo="A linha completa na gôndola">
        <Img src="img/suprahealth/nove-variacoes.webp" alt="Nove variações da linha SupraHealth" className="img-r mt-32" />
        <p className="corpo"><Lacuna>[PREENCHER: resultado ou aprendizado do projeto, com número só se houver fonte.]</Lacuna></p>
      </Secao>

      <CaseNav slug="suprahealth" />
    </div>
  );
}
