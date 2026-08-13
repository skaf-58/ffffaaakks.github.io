/* Conteúdo mock do protótipo Nifrep Notícias.
   Sem backend: todas as telas leem deste array. */

const NIFREP_DATE = "13 AGO 2026";
const NIFREP_TIME = "09:15";

const NIFREP_THEMES = [
  { slug: "macro", label: "Macro" },
  { slug: "mercados", label: "Mercados" },
  { slug: "empresas", label: "Empresas" },
  { slug: "energia-infra", label: "Energia & Infra" },
  { slug: "internacional", label: "Internacional" },
];

const NIFREP_SUBTHEMES = {
  "energia-infra": ["Elétrico", "Saneamento", "Transporte"],
};

const NIFREP_NEWS = [
  {
    id: "copom-ata-selic",
    source: "ESTADÃO",
    theme: "macro",
    time: "08:41",
    minutesAgo: 12,
    title: "Copom mantém Selic em 10,75% e sinaliza cautela para próximas reuniões",
    summary:
      "Ata do comitê reforça compromisso com a convergência da inflação à meta e cita riscos fiscais como fator de atenção.",
    reads: 4812,
    reads24h: 1240,
    reads30d: 9800,
  },
  {
    id: "dolar-payroll",
    source: "WSJ",
    theme: "macro",
    time: "07:55",
    minutesAgo: 58,
    title: "Dólar recua após payroll americano vir abaixo do esperado",
    summary:
      "Dados mais fracos do mercado de trabalho dos EUA reforçam aposta em corte de juros pelo Fed ainda este ano.",
    reads: 3190,
    reads24h: 2100,
    reads30d: 5200,
  },
  {
    id: "varejo-junho-vendas",
    source: "WSJ",
    theme: "macro",
    time: "07:20",
    minutesAgo: 93,
    title: "Vendas do varejo sobem 0,8% em junho e superam expectativas",
    summary:
      "Alta é puxada por combustíveis e supermercados, enquanto o setor de vestuário segue em desaceleração.",
    reads: 1870,
    reads24h: 340,
    reads30d: 6400,
  },
  {
    id: "ibovespa-recorde",
    source: "ESTADÃO",
    theme: "mercados",
    time: "08:10",
    minutesAgo: 43,
    title: "Ibovespa fecha em novo recorde nominal puxado por bancos e mineradoras",
    summary:
      "Índice acumula alta de 4% no mês, com destaque para papéis ligados a commodities e ao setor financeiro.",
    reads: 5204,
    reads24h: 2600,
    reads30d: 8100,
  },
  {
    id: "fluxo-estrangeiro-b3",
    source: "NYT",
    theme: "mercados",
    time: "06:50",
    minutesAgo: 143,
    title: "Fluxo estrangeiro para a B3 tem melhor mês desde 2023",
    summary:
      "Investidores internacionais retomam apetite por ações brasileiras em meio à queda do dólar e alta de commodities.",
    reads: 2765,
    reads24h: 980,
    reads30d: 4300,
  },
  {
    id: "cvm-consulta-cripto",
    source: "NYT",
    theme: "mercados",
    time: "06:05",
    minutesAgo: 190,
    title: "CVM abre consulta pública sobre regras para ativos digitais",
    summary:
      "Proposta define regras de custódia e transparência para exchanges que operam com investidores brasileiros.",
    reads: 1420,
    reads24h: 610,
    reads30d: 2100,
  },
  {
    id: "petrobras-plano-investimentos",
    source: "CNN",
    theme: "empresas",
    time: "08:02",
    minutesAgo: 51,
    title: "Petrobras eleva plano de investimentos para R$ 111 bilhões em 2027",
    summary:
      "Empresa prioriza exploração no pré-sal e projetos de transição energética no novo ciclo de investimentos.",
    reads: 3985,
    reads24h: 1500,
    reads30d: 7600,
  },
  {
    id: "vale-mariana-acordo",
    source: "UOL",
    theme: "empresas",
    time: "07:30",
    minutesAgo: 83,
    title: "Vale conclui novo repasse do acordo de reparação de Mariana",
    summary:
      "Recursos serão destinados a programas de recuperação ambiental e indenizações pendentes na bacia do Rio Doce.",
    reads: 2210,
    reads24h: 720,
    reads30d: 3900,
  },
  {
    id: "leilao-transmissao-energia",
    source: "UOL",
    theme: "energia-infra",
    subtheme: "Elétrico",
    time: "09:05",
    minutesAgo: 8,
    title: "Leilão de linhas de transmissão atrai 14 grupos e deságio médio de 18%",
    summary:
      "Aneel espera destravar R$ 9 bilhões em investimentos no sistema elétrico nacional até 2030.",
    reads: 1988,
    reads24h: 1890,
    reads30d: 2500,
  },
  {
    id: "saneamento-concessao-nordeste",
    source: "CNN",
    theme: "energia-infra",
    subtheme: "Saneamento",
    time: "07:48",
    minutesAgo: 65,
    title: "Concessão de saneamento no Nordeste prevê universalização até 2029",
    summary:
      "Consórcio vencedor se compromete a investir R$ 6,4 bilhões em água e esgoto na região metropolitana.",
    reads: 1156,
    reads24h: 430,
    reads30d: 2600,
  },
  {
    id: "concessao-rodovias",
    source: "ESTADÃO",
    theme: "energia-infra",
    subtheme: "Transporte",
    time: "09:10",
    minutesAgo: 5,
    title: "Governo relança concessão de rodovias após revisão de tarifas de pedágio",
    summary:
      "Novo edital reduz outorga mínima e amplia prazo de concessão para estimular disputa entre grupos internacionais.",
    reads: 2540,
    reads24h: 2050,
    reads30d: 3100,
  },
  {
    id: "oferta-restrita-fundo-infra",
    source: "UOL",
    theme: "energia-infra",
    subtheme: "Transporte",
    time: "06:30",
    minutesAgo: 165,
    title: "Fundo de infraestrutura capta R$ 800 milhões em oferta restrita",
    summary:
      "Recursos serão usados em rodovias e ferrovias já concedidas, com foco na duplicação de trechos críticos.",
    reads: 940,
    reads24h: 210,
    reads30d: 2700,
  },
  {
    id: "fed-decisao-juros",
    source: "NYT",
    theme: "internacional",
    time: "05:45",
    minutesAgo: 210,
    title: "Fed sinaliza corte de juros em setembro após dados de inflação",
    summary:
      "Comunicado do banco central americano abre espaço para a primeira redução da taxa em mais de um ano.",
    reads: 3312,
    reads24h: 1330,
    reads30d: 6900,
  },
  {
    id: "uniao-europeia-tarifas",
    source: "WSJ",
    theme: "internacional",
    time: "05:10",
    minutesAgo: 245,
    title: "União Europeia amplia tarifas sobre aço importado da Ásia",
    summary:
      "Medida busca proteger produtores locais em meio a excesso de oferta global do metal.",
    reads: 812,
    reads24h: 150,
    reads30d: 1900,
  },
];

const NIFREP_TREND_TOPICS = [
  { label: "Reforma tributária", meta: "18,2 mil posts · alta 24h" },
  { label: "Selic", meta: "11,4 mil posts · alta 24h" },
  { label: "Petrobras", meta: "9,8 mil posts · alta 24h" },
];

function themeLabel(slug) {
  const found = NIFREP_THEMES.find((t) => t.slug === slug);
  return found ? found.label : slug;
}

function newsById(id) {
  return NIFREP_NEWS.find((n) => n.id === id);
}

function latestNews(limit) {
  const sorted = [...NIFREP_NEWS].sort((a, b) => a.minutesAgo - b.minutesAgo);
  return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
}

function mostReadNews(limit) {
  const sorted = [...NIFREP_NEWS].sort((a, b) => b.reads - a.reads);
  return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
}

function readsForPeriod(item, period) {
  if (period === "24h") return item.reads24h;
  if (period === "30d") return item.reads30d;
  return item.reads;
}

function rankingByPeriod(period) {
  return [...NIFREP_NEWS].sort((a, b) => readsForPeriod(b, period) - readsForPeriod(a, period));
}

function newsByTheme(slug) {
  return latestNews().filter((n) => n.theme === slug);
}

function searchNews(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return latestNews().filter((n) => {
    return (
      n.title.toLowerCase().includes(q) ||
      n.summary.toLowerCase().includes(q) ||
      n.source.toLowerCase().includes(q) ||
      themeLabel(n.theme).toLowerCase().includes(q)
    );
  });
}
