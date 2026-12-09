import Lacuna from '../../components/Lacuna.jsx';
import { CaseHeader, Abertura, Ficha, CaseNav } from '../../components/CaseLayout.jsx';
import './otimiza.css';

const silos = [['Estoque', '0%', '6%', '-4deg'], ['Preços', '50%', '0%', '3deg'], ['Compras', '6%', '50%', '2deg'], ['Vendas', '52%', '46%', '-3deg']];
const feats = [
  ['Preços desatualizados', 'Precificação inteligente'], ['Estoque parado ou faltando', 'Estoque ajustado'],
  ['Processos manuais', 'Compras e cotações automáticas'], ['Decisão no escuro', 'Assistente com IA'],
];
const marcos = [
  ['01', 'Dor mapeada', 'Pesquisa de campo com donos de farmácia.', '#E8382C'],
  ['02', 'Produto', 'Uma visão unificada da loja, com IA.', '#1F6FE0'],
  ['03', 'Lançamento', 'Campanha 360: redes, mídia, eventos, LP e e-mail.', '#1F6FE0'],
  ['04', 'Nova marca', 'AM Farma vira Grupo Hiper Saúde.', '#FF6A2B'],
];

export default function Otimiza() {
  return (
    <div className="pg case-otimiza">
      <CaseHeader />
      <section className="oti-hero">
        <div className="abertura g2 alinha-centro">
          <div>
            <Abertura rotulo="Case 01 · Produto digital" titulo="Otimiza"
              frase="Um SaaS com IA para farmácias, nascido da dor do dono de loja. Desenhei telas, fluxos e páginas de captação, e o lançamento trouxe junto uma nova marca: a AM Farma virou Grupo Hiper Saúde." />
          </div>
          <div className="painel" role="img" aria-label="Ilustração do painel do Otimiza com indicadores e assistente de IA">
            <div className="painel__topo"><span className="painel__marca">Otimiza</span><span className="painel__pill">Farmácia Centro · hoje</span></div>
            <div className="painel__kpis">
              {['Vendas', 'Estoque parado', 'Margem'].map((k) => (
                <div key={k}><div className="painel__k">{k}</div><div className="painel__v"><Lacuna>[VALOR]</Lacuna></div></div>
              ))}
            </div>
            <div className="painel__grafico" aria-hidden="true">
              {[40, 55, 48, 70, 64, 90].map((h, i) => <span key={i} style={{ height: `${h}%`, background: i === 5 ? '#1F6FE0' : '#C9D9F5' }} />)}
            </div>
            <div className="painel__ia"><span>Assistente IA</span><br />"3 produtos vão faltar na sexta. Quer gerar a cotação agora?"</div>
          </div>
        </div>
      </section>

      <section className="secao">
        <Ficha className="ficha--compacta" itens={[
          ['Contexto', 'Grupo Hiper Saúde'], ['Produto', 'SaaS B2B para farmácias'],
          ['Ano', '2023–2025'], ['Papel', 'Direção de arte e UX/UI · time de 5 designers'],
        ]} />
      </section>

      <section className="secao">
        <div className="g2 alinha-centro">
          <div>
            <p className="rotulo" style={{ color: '#E8382C' }}>A dor</p>
            <h2 className="h2">Um sistema para cada coisa. Nenhuma visão do todo.</h2>
            <p className="corpo">O dono de farmácia independente olhava estoque num lugar, preço em outro, compras numa planilha e vendas no caixa. Decidia no escuro.</p>
          </div>
          <div className="silos" aria-hidden="true">
            {silos.map(([t, x, y, r]) => (
              <div key={t} className="silo" style={{ left: x, top: y, transform: `rotate(${r})` }}>
                <div className="silo__dots"><span /><span /></div><div className="silo__t">{t}</div><div className="silo__l" /><div className="silo__l silo__l--curta" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="faixa oti-claro">
        <section className="secao">
          <p className="rotulo oti-azul">O produto</p>
          <h2 className="h2">Tudo numa tela só, com uma IA que avisa antes do problema.</h2>
          <div className="g4 mt-40 oti-feats">
            {feats.map(([a, d]) => <div key={a}><div className="oti-feats__a">{a}</div><div className="oti-feats__d">{d}</div></div>)}
          </div>
          <p className="nota oti-nota">Pares tirados das peças de lançamento</p>
        </section>
      </div>

      <section className="secao">
        <p className="rotulo">O lançamento</p>
        <h2 className="h2">Lançar o produto pediu uma marca à altura dele.</h2>
        <p className="corpo">Assim como a AM Farma virou Grupo Hiper Saúde, a comunicação passou de distribuidora para empresa de tecnologia em saúde. O Otimiza foi a prova dessa mudança.</p>
        <ol className="marcos">
          {marcos.map(([n, t, d, cor]) => (
            <li key={n}><div className="marcos__ponto" style={{ background: cor }} /><div className="marcos__n">{n}</div><div className="marcos__t">{t}</div><p>{d}</p></li>
          ))}
        </ol>
        <div className="troca">
          <span className="troca__de">AM Farma</span><span className="troca__seta" aria-hidden="true">→</span><span className="troca__para">Grupo Hiper Saúde</span>
          <span className="troca__nota"><Lacuna>[CRIAR] KV do lançamento e aplicação da marca</Lacuna></span>
        </div>
      </section>

      <div className="faixa oti-resultado">
        <section className="secao">
          <p className="rotulo" style={{ color: '#FFFFFF' }}>Resultado</p>
          <div className="oti-num"><span className="oti-num__de">400</span><span className="oti-num__seta" aria-hidden="true">→</span><span>1.200</span></div>
          <p className="oti-num__txt">farmácias usando o Otimiza no período em que conduzi a comunicação.</p>
        </section>
      </div>

      <CaseNav slug="otimiza" />
    </div>
  );
}
