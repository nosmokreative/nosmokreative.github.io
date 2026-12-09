import Img from '../../components/Img.jsx';
import Lacuna from '../../components/Lacuna.jsx';
import { CaseHeader, Abertura, Ficha, CaseNav } from '../../components/CaseLayout.jsx';
import './fia-mensais.css';

// KVs da faixa automática. `img: null` = ainda não exportado (V1).
const kvs = [
  { nome: 'Prime Week', img: 'img/fia-campanhas-mensais/prime-week.webp' },
  { nome: 'Best Sellers' }, { nome: 'Top Sellers' }, { nome: 'Black November' }, { nome: 'Gestão de Projetos' },
  { nome: 'Grandes Executivos' }, { nome: 'Carreira Objetiva' }, { nome: 'Vantagem Competitiva' }, { nome: 'Aniversário' },
];
const ciclo = [
  ['01', '→', 'Analisar', 'CPL, CTR e volume de leads de cada criativo no ar.'],
  ['02', '→', 'Hipótese', 'O que muda: oferta, gancho, rosto ou formato.'],
  ['03', '→', 'Criar', 'Novo criativo a partir do KV mestre do mês.'],
  ['04', '↺', 'Medir leads', 'Qualidade e custo do lead decidem a próxima troca.'],
];
const AMA = '#FFB400', AZU = '#3B82F6', ROX = '#8B5CF6';
const meses = [
  ['Setembro', 8, 'Prime Week, Best Sellers, Liderança, Gestão de Projetos', AMA],
  ['Outubro', 6, 'Top Sellers, Marketing e Tecnologia, MBA Finanças, fechamento', AZU],
  ['Novembro', 1, 'Black November', AMA],
  ['Dezembro', 4, 'Gestão de Projetos, Administração Estratégica', AZU],
  ['Janeiro', 5, 'Grandes Executivos, Carreira Objetiva, fechamento', ROX],
  ['Fevereiro', 5, 'Vantagem Competitiva, Prime Week, fechamento', AMA],
  ['Abril', 7, null, AZU],
  ['Maio', 7, null, ROX],
  ['Junho', 1, 'Aniversário', AMA],
];

function KV({ k, oculto }) {
  return (
    <div className="kv" aria-hidden={oculto || undefined}>
      {k.img ? <Img src={k.img} alt={oculto ? '' : k.nome} /> : <span>KV · {k.nome}</span>}
    </div>
  );
}

export default function FiaMensais() {
  return (
    <div className="pg case-fia-mensais">
      <CaseHeader />
      <section className="abertura">
        <Abertura rotulo="Case 02 · Campanhas de performance" titulo="FIA Online"
          frase="Campanhas novas todo mês, de setembro a junho. O desafio: manter ritmo e variedade sem perder a cara da marca.">
          <Ficha itens={[['Contexto', 'UOL EdTech'], ['Cliente', 'FIA Online'], ['Período', 'Set/2025 a jun/2026'], ['Papel', 'Diretor de Arte Sênior']]} />
        </Abertura>
      </section>

      <section className="secao">
        <div className="ritmo">
          <div className="ritmo__mid">
            <div className="ritmo__conceito"><div className="ritmo__k">Cada campanha</div><div className="ritmo__t">1 conceito</div><div className="ritmo__d">KV mestre da campanha</div></div>
            <div className="ritmo__seta" aria-hidden="true">→</div>
            <div className="ritmo__midias">
              <div style={{ borderTopColor: AZU }}><div className="ritmo__k">Meta Ads</div><div className="ritmo__v">4–5 dias</div><div className="ritmo__d">um criativo novo</div></div>
              <div style={{ borderTopColor: AMA }}><div className="ritmo__k">Google Ads</div><div className="ritmo__v">15 dias</div><div className="ritmo__d">um criativo novo</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="faixa-kv" aria-label="Campanhas da FIA Online em sequência">
        <div className="mq">
          {kvs.map((k) => <KV key={k.nome} k={k} />)}
          {kvs.map((k) => <KV key={`${k.nome}-2`} k={k} oculto />)}
        </div>
        <p className="nota faixa-kv__nota">Rolagem automática. <Lacuna>V1: exportar os KVs que faltam</Lacuna></p>
      </section>

      <section className="secao">
        <p className="rotulo" style={{ color: AMA }}>O ritmo em números</p>
        <h2 className="h2">44 KVs mestres viraram dezenas de criativos em rotação.</h2>
        <p className="corpo">No mesmo ritmo, somando FIA, FAAP e PUCRS, eram 4 a 5 campanhas por mês, com mais de R$ 3 milhões mensais em mídia e foco em CAC e CPL.</p>
        <div className="nums">
          <div className="card"><div className="big">6–7</div><p>criativos novos por campanha, por mês, no Meta (30 dias ÷ 4–5)</p></div>
          <div className="card"><div className="big">2</div><p>criativos novos por campanha, por mês, no Google (30 ÷ 15)</p></div>
          <div className="card"><div className="big" style={{ color: AMA }}>72–81</div><p>trocas de criativo por linha de campanha em 9 meses, nas duas mídias</p></div>
          <div className="card"><div className="big">~2</div><p>criativos de rotação para cada KV mestre</p></div>
        </div>
        <p className="nota">Estimativa pelo ritmo mínimo de troca. Não conta formatos (feed, stories, display) de cada criativo. <Lacuna>[CONFERIR]</Lacuna></p>
      </section>

      <div className="faixa fundo-sup">
        <section className="secao">
          <p className="rotulo" style={{ color: AMA }}>Metodologia</p>
          <h2 className="h2">A comunicação nasce do resultado da campanha anterior.</h2>
          <ol className="ciclo">
            {ciclo.map(([n, s, t, d]) => (
              <li key={n}><div className="ciclo__topo"><span>{n}</span><span aria-hidden="true">{s}</span></div><div className="ciclo__t">{t}</div><p>{d}</p></li>
            ))}
          </ol>
          <p className="corpo">E o ciclo recomeça: o lead de hoje orienta o criativo da próxima troca.</p>
        </section>
      </div>

      <section className="secao">
        <p className="rotulo" style={{ color: AMA }}>Calendário</p>
        <h2 className="h2">Mês a mês</h2>
        <ul className="g3 cal">
          {meses.map(([nome, qtd, temas, cor]) => (
            <li key={nome}>
              <div className="cal__kv" style={{ borderBottomColor: cor }}>KV de {nome}</div>
              <div className="cal__txt">
                <div className="cal__topo"><span>{nome}</span><span>{qtd} KVs</span></div>
                <p>{temas ?? <Lacuna>[PREENCHER: campanhas do mês]</Lacuna>}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="faixa fundo-sup">
        <section className="secao">
          <div className="g2">
            <div><p className="rotulo" style={{ color: AMA }}>Sistema visual</p><h2 className="h2">Muda a campanha, fica a assinatura.</h2></div>
            <ul className="lista-linhas">
              <li><strong>Fundo escuro com foto de professor</strong><span>Autoridade da escola em primeiro plano.</span></li>
              <li><strong>Oferta sempre no mesmo lugar</strong><span>Desconto e parcelamento em bloco fixo, fácil de comparar.</span></li>
              <li><strong>Cor de destaque por campanha</strong><span>Amarelo, azul ou roxo marcam a ocasião sem trocar a base.</span></li>
            </ul>
          </div>
        </section>
      </div>

      <CaseNav slug="fia-campanhas-mensais" />
    </div>
  );
}
