import Img from '../../components/Img.jsx';
import Lacuna from '../../components/Lacuna.jsx';
import FigmaEmbed from '../../components/FigmaEmbed.jsx';
import { CaseHeader, Abertura, Ficha, CaseNav } from '../../components/CaseLayout.jsx';
import './evento.css';

const VERM = '#E8382C';
const VERM_TXT = '#F0584D'; // vermelho da campanha clareado para texto sobre fundo escuro (AA)
// V1: colar aqui o link público de visualização do protótipo da LP no Figma.
const FIGMA_LP_EVENTO = '';

const dono = ['Estratégia do lançamento', 'Roteiro de fases', 'Copy das peças', 'Direção de arte', 'Landing pages', 'Aprovação final'];
const fases = [
  ['Fase 1', 'Aquecimento', 'A dor do dono de farmácia: "Preço não se chuta".', '#3B82F6'],
  ['Fase 2', 'Inscrição', 'KV, LP e mídia levam ao cadastro no evento.', '#3B82F6'],
  ['Fase 3', 'Ao vivo', '17/jun, 19h, no YouTube. "Última oportunidade" nos stories.', VERM],
  ['Fase 4', 'Abertura', 'LPs de vendas e afiliados recebem quem assistiu.', '#FF6A2B'],
];

export default function Evento() {
  return (
    <div className="pg case-evento">
      <CaseHeader />
      <section className="abertura">
        <Abertura rotulo="Case 05 · Lançamento por evento" titulo="Otimiza ao vivo"
          frase="Um lançamento no modelo dos grandes lançamentos digitais: aquecer, gerar desejo, entregar ao vivo e abrir a venda. Da estratégia à última peça aprovada, passou por mim.">
          <Ficha itens={[['Contexto', 'Grupo Hiper Saúde'], ['Evento', '17/jun · 19h · YouTube'], ['Ano', '2024'], ['Papel', <>Direção de arte · <Lacuna>[Pleno ou Sênior]</Lacuna></>]]} />
        </Abertura>
      </section>

      <section className="secao">
        <Img src="img/otimiza-evento-lps/kv-evento.webp" alt="KV do evento gratuito Otimiza, 17 de junho às 19h" eager className="img-r ev-kv" />
      </section>

      <section className="secao">
        <p className="rotulo" style={{ color: VERM_TXT }}>Ponta a ponta</p>
        <h2 className="h2">Da estratégia à aprovação</h2>
        <ul className="dono">{dono.map((d) => <li key={d}>{d}</li>)}</ul>
      </section>

      <section className="secao">
        <p className="rotulo" style={{ color: VERM_TXT }}>A campanha</p>
        <h2 className="h2">As fases do lançamento</h2>
        <p className="corpo">Cada fase tem uma função e um tom. Os stories mostram a virada: começam na dor do dono de farmácia e terminam na urgência.</p>
        <Img src="img/otimiza-evento-lps/stories.webp" alt="Sete stories da campanha do evento" className="img-r mt-40" />
        <ol className="g4 fases">
          {fases.map(([n, t, d, cor]) => (
            <li key={n} style={{ borderTopColor: cor }}><div className="fases__n">{n}</div><div className="fases__t">{t}</div><p>{d}</p></li>
          ))}
        </ol>
      </section>

      <div className="faixa fundo-sup">
        <section className="secao">
          <div className="g2 alinha-centro">
            <div>
              <p className="rotulo" style={{ color: VERM_TXT }}>Landing page do evento</p>
              <h2 className="h2">Inscrição na primeira dobra.</h2>
              <p className="corpo">Contagem regressiva, formulário à vista e, abaixo, o que o Otimiza entrega, para quem é o evento e depoimentos de donos de farmácia.</p>
              <p className="nota">Navegue pela página sem sair do case</p>
            </div>
            <FigmaEmbed url={FIGMA_LP_EVENTO} previa="img/otimiza-evento-lps/lp-evento.webp" alt="Protótipo da landing page do evento" />
          </div>
        </section>
      </div>

      <section className="secao">
        <p className="rotulo" style={{ color: VERM_TXT }}>Depois do evento</p>
        <h2 className="h2">Landing pages de afiliados e de vendas</h2>
        <div className="g2 mt-40 lps">
          {[['Afiliados', 'lp-afiliados', 'Landing page do programa de afiliados'], ['Vendas', 'lp-vendas', 'Landing page de vendas do Otimiza']].map(([t, f, alt]) => (
            <div key={t} className="lp">
              <div className="lp__rolagem" tabIndex={0} aria-label={`${alt}, role para ver`}><Img src={`img/otimiza-evento-lps/${f}.webp`} alt={alt} /></div>
              <div className="lp__txt"><h3>{t}</h3><p><Lacuna>[PREENCHER: objetivo da página e público.]</Lacuna></p></div>
            </div>
          ))}
        </div>
        <p className="nota"><Lacuna>V1: miniaturas provisórias, exportar em alta</Lacuna></p>
      </section>

      <section className="secao">
        <p className="rotulo" style={{ color: VERM_TXT }}>Resultado</p>
        <p className="case-lead"><Lacuna>[PREENCHER: inscritos, presença ao vivo ou conversão, se houver fonte.]</Lacuna></p>
      </section>

      <CaseNav slug="otimiza-evento-lps" />
    </div>
  );
}
