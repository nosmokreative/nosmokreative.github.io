import Img from '../../components/Img.jsx';
import Lacuna from '../../components/Lacuna.jsx';
import { CaseHeader, Abertura, Ficha, CaseNav, Secao } from '../../components/CaseLayout.jsx';
import './fia-rebrand.css';

const paleta = [
  ['Verde FIA', '#0F3B2C', 'fundo'], ['Verde escuro', '#0A231B', 'contraste'], ['Teal', '#1FB69A', 'destaque'],
  ['Lima', '#B8F26A', 'chamada'], ['Branco', '#FFFFFF', 'texto'],
];
const LIMA = '#9BE15D';

export default function FiaRebrand() {
  return (
    <div className="pg case-fia-rebrand">
      <CaseHeader />
      <section className="abertura">
        <Abertura rotulo="Case 03 · Identidade visual" selo={<span className="selo">Proposta</span>} titulo="FIA Online"
          frase="Uma proposta de nova identidade para a pós e o MBA online da FIA: mais sóbria, mais executiva e pronta para viver em tela.">
          <Ficha itens={[['Contexto', 'UOL EdTech'], ['Cliente', 'FIA Online'], ['Ano', <Lacuna>[PREENCHER]</Lacuna>], ['Papel', 'Direção de arte']]} />
        </Abertura>
      </section>

      <section className="secao">
        <Img src="img/fia-proposta-rebrand/stories.webp" alt="Stories da proposta de rebrand FIA Online" eager className="img-r" />
      </section>

      <div className="faixa fia-verde">
        <section className="secao">
          <div className="g2">
            <div><p className="rotulo" style={{ color: LIMA }}>1 · Diagnóstico</p><h2 className="h2">Por que mudar</h2></div>
            <p className="fia-texto"><Lacuna>[PREENCHER: o que a identidade atual não resolvia — peso visual de varejo, pouca diferença entre cursos, baixa percepção de escola executiva.]</Lacuna></p>
          </div>
        </section>
      </div>

      <Secao rotulo="2 · Logo" cor={LIMA} titulo="Assinatura e versões">
        <Img src="img/fia-proposta-rebrand/logo.webp" alt="Versões da logo FIA Online em verde, branco e preto" className="img-r mt-32" />
        <p className="corpo">Versão completa, horizontal e em selo, para fundo claro, verde e preto.</p>
      </Secao>

      <Secao rotulo="3 · Paleta" cor={LIMA} titulo="Verde de escola, lima de chamada">
        <ul className="pal">
          {paleta.map(([nome, hex, uso]) => (
            <li key={nome}><div style={{ background: hex }} className="pal__cor" /><div className="pal__txt"><strong>{nome}</strong><span>{hex} · {uso}</span></div></li>
          ))}
        </ul>
        <p className="nota"><Lacuna>[CONFERIR: valores aproximados, conferir com o Figma]</Lacuna></p>
      </Secao>

      <section className="secao">
        <div className="g2 alinha-centro">
          <div>
            <p className="rotulo" style={{ color: LIMA }}>4 · Fotografia</p>
            <h2 className="h2">Professores como protagonistas.</h2>
            <p className="corpo">Retratos em fundo verde escuro, luz lateral e postura executiva. O corpo docente vira o argumento de venda.</p>
          </div>
          <Img src="img/fia-proposta-rebrand/professores.webp" alt="Retratos de professores em fundo verde escuro" className="img-r" />
        </div>
      </section>

      <div className="faixa fia-verde">
        <Secao rotulo="5 · Aplicações" cor={LIMA} titulo="O sistema em uso">
          <div className="fia-apps">
            <figure><Img src="img/fia-proposta-rebrand/tecnologias-emergentes.webp" alt="Peças da pós em Tecnologias Emergentes" className="img-r" /><figcaption>Tecnologias Emergentes: KV, stories, CRM e mídia</figcaption></figure>
            <figure><Img src="img/fia-proposta-rebrand/gestao-de-projetos.webp" alt="Peças da pós em Gestão de Projetos" className="img-r" /><figcaption>Gestão de Projetos: KV, stories, CRM e mídia</figcaption></figure>
            <div className="g2">
              <figure><Img src="img/fia-proposta-rebrand/stories-institucionais.webp" alt="Stories institucionais e de lançamento" className="img-r" /><figcaption>Stories institucionais e de lançamento</figcaption></figure>
              <figure><Img src="img/fia-proposta-rebrand/banners.webp" alt="Banners horizontais FIA Online" className="img-r" /><figcaption>Banners de mídia</figcaption></figure>
            </div>
          </div>
          <p className="nota"><Lacuna>V1: exportar estas peças em alta do Figma</Lacuna></p>
        </Secao>
      </div>

      <CaseNav slug="fia-proposta-rebrand" />
    </div>
  );
}
