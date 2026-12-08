// Fonte única dos cases: ordem, slug (URL), dados do índice da home e metadados de prévia de link.
// Regra: depois de publicado, nenhum slug muda.

export const SITE = {
  nome: 'Matheus Siqueira',
  titulo: 'Matheus Siqueira — Diretor de Arte Sênior',
  descricao:
    'Portfólio de Matheus Siqueira: direção de arte e growth. Marca, campanha, landing page, e-mail e relatório.',
  linkedin: '[PREENCHER: URL do LinkedIn]',
  behance: 'https://www.behance.net/msiqueira',
  curriculo: 'curriculo-matheus-siqueira.pdf',
};

// Ordem: Otimiza e FIA rebrand em destaque; depois cronológica, do mais recente ao mais antigo.
export const projetos = [
  {
    slug: 'otimiza-relancamento',
    n: '01',
    titulo: 'Otimiza',
    tipo: 'Lançamento de produto',
    ctx: 'Grupo Hiper Saúde',
    ano: '[ANO]',
    bg: '#1F6FE0',
    capa: 'img/otimiza-relancamento/capa.webp',
    alt: 'Peças do lançamento Otimiza',
    desc: 'Um sistema com IA cujo lançamento trouxe junto uma nova marca.',
  },
  {
    slug: 'fia-proposta-rebrand',
    n: '02',
    titulo: 'FIA Online — rebrand',
    tipo: 'Identidade (proposta)',
    ctx: 'UOL EdTech',
    ano: '[ANO]',
    bg: '#0F3B2C',
    capa: 'img/fia-proposta-rebrand/stories.webp',
    alt: 'Stories da proposta de rebrand FIA',
    desc: 'Uma identidade mais executiva para a pós e o MBA online.',
  },
  {
    slug: 'fia-campanhas-mensais',
    n: '03',
    titulo: 'FIA Online — mensais',
    tipo: 'Performance',
    ctx: 'UOL EdTech',
    ano: '[ANO]',
    bg: '#1A1A1A',
    capa: 'img/fia-campanhas-mensais/prime-week.webp',
    alt: 'KV Prime Week FIA Online',
    desc: 'Um conceito por mês, desdobrado em dezenas de criativos para Meta e Google.',
  },
  {
    slug: 'sabesp',
    n: '04',
    titulo: 'Sabesp',
    tipo: 'Apresentação',
    ctx: 'Independente',
    ano: '2024',
    bg: '#14CFFF',
    capa: 'img/sabesp/capa.webp',
    alt: 'Slides Sabesp 50 anos',
    desc: 'A resposta às enchentes no RS contada para uma plateia, não para engenheiros.',
  },
  {
    slug: 'otimiza-evento-lps',
    n: '05',
    titulo: 'Otimiza ao vivo',
    tipo: 'Lançamento por evento',
    ctx: 'Grupo Hiper Saúde',
    ano: '2024',
    bg: '#2A2A2A',
    capa: 'img/otimiza-evento-lps/capa.webp',
    alt: 'KV, stories e LP do evento',
    desc: 'Um lançamento ponta a ponta, da estratégia à última peça aprovada.',
  },
  {
    slug: 'suprahealth',
    n: '06',
    titulo: 'SupraHealth',
    tipo: 'Embalagem',
    ctx: 'Grupo Hiper Saúde',
    ano: '[ANO]',
    bg: '#E9E9E9',
    capa: 'img/suprahealth/linha-completa.webp',
    alt: 'Linha SupraHealth em nove cores',
    desc: 'Uma linha que se perdia na prateleira passou a vender o benefício, não a fórmula.',
  },
];

// Metadados de prévia de link (WhatsApp/LinkedIn não rodam JS: isto só funciona porque o build pré-renderiza cada rota).
export const metaCases = {
  suprahealth: {
    title: 'SupraHealth — redesign de embalagem | Matheus Siqueira',
    description: 'Uma linha de suplementos que se perdia na prateleira ganhou um sistema de cor que vende o benefício, não a fórmula.',
  },
  'otimiza-relancamento': {
    title: 'Otimiza — lançamento de produto | Matheus Siqueira',
    description: 'Um sistema com IA para farmácias cujo lançamento trouxe junto uma nova marca: o Grupo Hiper Saúde.',
  },
  'fia-proposta-rebrand': {
    title: 'FIA Online — proposta de rebrand | Matheus Siqueira',
    description: 'Uma proposta de identidade mais sóbria e executiva para a pós e o MBA online da FIA.',
  },
  sabesp: {
    title: 'Sabesp 50 anos — apresentação institucional | Matheus Siqueira',
    description: 'A resposta da Sabesp às enchentes no Rio Grande do Sul contada para uma plateia, não para engenheiros.',
  },
  'fia-campanhas-mensais': {
    title: 'FIA Online — campanhas mensais | Matheus Siqueira',
    description: 'Um conceito por mês, desdobrado em dezenas de criativos para Meta Ads e Google Ads.',
  },
  'otimiza-evento-lps': {
    title: 'Otimiza ao vivo — lançamento por evento | Matheus Siqueira',
    description: 'Um lançamento por evento ponta a ponta: estratégia, fases, peças, landing pages e aprovação.',
  },
};

export function vizinhos(slug) {
  const i = projetos.findIndex((p) => p.slug === slug);
  const n = projetos.length;
  return { anterior: projetos[(i - 1 + n) % n], proximo: projetos[(i + 1) % n], indice: i };
}
