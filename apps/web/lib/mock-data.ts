// ============================================
// MOCK DATA — Centralized sample data for API routes
// Matches interfaces from docs/TYPES.md exactly
// Replace with real DB queries when Drizzle is set up
// ============================================

// --- Politicians ---

export interface TPoliticianCard {
  id: string;
  name: string;
  slug: string;
  party: string | null;
  stateUf: string;
  photoUrl: string | null;
  role: "deputado" | "senador";
  isFollowed: boolean;
}

export interface TPoliticianStats {
  totalVotes: number;
  totalExpenses: number;
  totalBills: number;
  attendanceRate: number;
  lastActivity: string | null;
}

export interface TPoliticianProfile {
  id: string;
  externalId: string;
  source: "camara" | "senado";
  name: string;
  slug: string;
  party: string | null;
  stateUf: string;
  photoUrl: string | null;
  role: "deputado" | "senador";
  legislature: string | null;
  status: "active" | "inactive" | "away";
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  isFollowed: boolean;
  followerCount: number;
  stats: TPoliticianStats;
  recentPosts: TPost[];
}

// --- Posts ---

export type PostType = "voto" | "gasto" | "projeto" | "noticia";

export interface TVotoFact {
  type: "voto";
  proposicaoId: string;
  proposicaoTitulo: string;
  voto: "sim" | "nao" | "abstencao" | "obstrucao" | "ausente";
  resultado: "aprovado" | "rejeitado" | "em_andamento";
  totalSim: number;
  totalNao: number;
  totalAbstencao: number;
}

export interface TGastoFact {
  type: "gasto";
  categoria: string;
  valor: number;
  fornecedor: string | null;
  documento: string | null;
  dataDocumento: string;
}

export interface TProjetoFact {
  type: "projeto";
  proposicaoId: string;
  siglaTipo: string;
  numero: number;
  ano: number;
  ementa: string;
  situacao: string;
  dataApresentacao: string;
}

export interface TNoticiaFact {
  type: "noticia";
  fonte: string;
  url: string;
  imageUrl: string | null;
  resumo: string;
}

export type TFactData = TVotoFact | TGastoFact | TProjetoFact | TNoticiaFact;

export interface TPost {
  id: string;
  politicianId: string;
  politician: TPoliticianCard;
  type: PostType;
  title: string;
  summary: string | null;
  factData: TFactData;
  sourceUrl: string | null;
  sourceName: string | null;
  engagementScore: number;
  likeCount: number;
  dislikeCount: number;
  publishedAt: string;
  createdAt: string;
}

// --- Trends ---

export interface TTrend {
  id: string;
  topic: string;
  category: PostType | null;
  score: number;
  postCount: number;
  relatedPostIds: string[];
  calculatedAt: string;
}

// --- Notifications ---

export interface TNotification {
  id: string;
  userId: string;
  type: "voto" | "gasto" | "projeto" | "processo" | "sistema";
  title: string;
  body: string | null;
  data: {
    postIds?: string[];
    politicianIds?: string[];
    url?: string;
  };
  isAggregated: boolean;
  aggregatedCount: number;
  readAt: string | null;
  createdAt: string;
}

export interface TNotificationPreferences {
  userId: string;
  gastos: boolean;
  votos: boolean;
  projetos: boolean;
  processos: boolean;
  sistema: boolean;
}

// --- Saved ---

export interface TSavedFolder {
  id: string;
  userId: string;
  name: string;
  itemCount: number;
  createdAt: string;
}

// --- Search ---

export interface TPartyCard {
  sigla: string;
  name: string;
  memberCount: number;
  governmentPosition: "base" | "oposicao" | "independente";
}

// ============================================
// MOCK DATA INSTANCES
// ============================================

export const MOCK_POLITICIANS: TPoliticianCard[] = [
  {
    id: "p1",
    name: "Nikolas Ferreira",
    slug: "nikolas-ferreira-pl-mg",
    party: "PL",
    stateUf: "MG",
    photoUrl: "https://www.camara.leg.br/internet/deputado/bandep/204554.jpg",
    role: "deputado",
    isFollowed: false,
  },
  {
    id: "p2",
    name: "Tabata Amaral",
    slug: "tabata-amaral-psb-sp",
    party: "PSB",
    stateUf: "SP",
    photoUrl: "https://www.camara.leg.br/internet/deputado/bandep/204521.jpg",
    role: "deputado",
    isFollowed: true,
  },
  {
    id: "p3",
    name: "Eduardo Bolsonaro",
    slug: "eduardo-bolsonaro-pl-sp",
    party: "PL",
    stateUf: "SP",
    photoUrl: "https://www.camara.leg.br/internet/deputado/bandep/160527.jpg",
    role: "deputado",
    isFollowed: false,
  },
  {
    id: "p4",
    name: "Guilherme Boulos",
    slug: "guilherme-boulos-psol-sp",
    party: "PSOL",
    stateUf: "SP",
    photoUrl: "https://www.camara.leg.br/internet/deputado/bandep/204560.jpg",
    role: "deputado",
    isFollowed: false,
  },
  {
    id: "p5",
    name: "Erika Hilton",
    slug: "erika-hilton-psol-sp",
    party: "PSOL",
    stateUf: "SP",
    photoUrl: "https://www.camara.leg.br/internet/deputado/bandep/220593.jpg",
    role: "deputado",
    isFollowed: true,
  },
  {
    id: "p6",
    name: "Flávio Bolsonaro",
    slug: "flavio-bolsonaro-pl-rj",
    party: "PL",
    stateUf: "RJ",
    photoUrl: "https://www.senado.leg.br/senadores/img/fotos-oficiais/senador5385.jpg",
    role: "senador",
    isFollowed: false,
  },
  {
    id: "p7",
    name: "Randolfe Rodrigues",
    slug: "randolfe-rodrigues-pt-ap",
    party: "PT",
    stateUf: "AP",
    photoUrl: "https://www.senado.leg.br/senadores/img/fotos-oficiais/senador5953.jpg",
    role: "senador",
    isFollowed: false,
  },
  {
    id: "p8",
    name: "Simone Tebet",
    slug: "simone-tebet-mdb-ms",
    party: "MDB",
    stateUf: "MS",
    photoUrl: "https://www.senado.leg.br/senadores/img/fotos-oficiais/senador5732.jpg",
    role: "senador",
    isFollowed: false,
  },
  {
    id: "p9",
    name: "André Janones",
    slug: "andre-janones-avante-mg",
    party: "AVANTE",
    stateUf: "MG",
    photoUrl: "https://www.camara.leg.br/internet/deputado/bandep/204529.jpg",
    role: "deputado",
    isFollowed: false,
  },
  {
    id: "p10",
    name: "Marcel van Hattem",
    slug: "marcel-van-hattem-novo-rs",
    party: "NOVO",
    stateUf: "RS",
    photoUrl: "https://www.camara.leg.br/internet/deputado/bandep/178957.jpg",
    role: "deputado",
    isFollowed: false,
  },
];

export const MOCK_POSTS: TPost[] = [
  {
    id: "post-1",
    politicianId: "p1",
    politician: MOCK_POLITICIANS[0],
    type: "voto",
    title: "Nikolas Ferreira votou SIM na PEC 65/2023 (Autonomia do Banco Central)",
    summary:
      "O deputado Nikolas Ferreira (PL-MG) votou favoravelmente à PEC que transforma o Banco Central em empresa pública de natureza especial, conferindo autonomia financeira e orçamentária à instituição.",
    factData: {
      type: "voto",
      proposicaoId: "2366818",
      proposicaoTitulo: "PEC 65/2023",
      voto: "sim",
      resultado: "aprovado",
      totalSim: 344,
      totalNao: 89,
      totalAbstencao: 12,
    },
    sourceUrl: "https://www.camara.leg.br/propostas-legislativas/2366818",
    sourceName: "Câmara dos Deputados",
    engagementScore: 8500,
    likeCount: 1243,
    dislikeCount: 89,
    publishedAt: "2025-11-19T18:30:00Z",
    createdAt: "2025-11-19T18:35:00Z",
  },
  {
    id: "post-2",
    politicianId: "p2",
    politician: MOCK_POLITICIANS[1],
    type: "gasto",
    title: "Tabata Amaral registrou gasto de R$ 4.280,00 em divulgação de atividade parlamentar",
    summary:
      "A deputada Tabata Amaral (PSB-SP) utilizou a cota parlamentar para despesa de divulgação de atividade parlamentar no valor de R$ 4.280,00, referente a serviços gráficos.",
    factData: {
      type: "gasto",
      categoria: "Divulgação da Atividade Parlamentar",
      valor: 428000,
      fornecedor: "Gráfica Express LTDA",
      documento: "NF 2025/001234",
      dataDocumento: "2025-10-15",
    },
    sourceUrl: "https://www.camara.leg.br/cota-parlamentar",
    sourceName: "CEAP - Câmara dos Deputados",
    engagementScore: 3200,
    likeCount: 56,
    dislikeCount: 234,
    publishedAt: "2025-11-20T14:00:00Z",
    createdAt: "2025-11-20T14:05:00Z",
  },
  {
    id: "post-3",
    politicianId: "p4",
    politician: MOCK_POLITICIANS[3],
    type: "projeto",
    title: "Guilherme Boulos apresentou PL 4521/2025 — Regulamentação do Trabalho por Aplicativo",
    summary:
      "O deputado Guilherme Boulos (PSOL-SP) apresentou projeto de lei que estabelece direitos trabalhistas mínimos para profissionais que prestam serviços por meio de plataformas digitais.",
    factData: {
      type: "projeto",
      proposicaoId: "2401234",
      siglaTipo: "PL",
      numero: 4521,
      ano: 2025,
      ementa: "Regulamenta as relações de trabalho em plataformas digitais de transporte e entrega.",
      situacao: "Tramitando",
      dataApresentacao: "2025-11-10",
    },
    sourceUrl: "https://www.camara.leg.br/propostas-legislativas/2401234",
    sourceName: "Câmara dos Deputados",
    engagementScore: 6700,
    likeCount: 892,
    dislikeCount: 341,
    publishedAt: "2025-11-10T10:00:00Z",
    createdAt: "2025-11-10T10:05:00Z",
  },
  {
    id: "post-4",
    politicianId: "p7",
    politician: MOCK_POLITICIANS[6],
    type: "noticia",
    title: "Randolfe Rodrigues defende votação da reforma tributária no Senado até dezembro",
    summary:
      "O senador e líder do governo no Congresso, Randolfe Rodrigues (PT-AP), afirmou que a regulamentação da reforma tributária será votada no Senado antes do recesso parlamentar.",
    factData: {
      type: "noticia",
      fonte: "Agência Senado",
      url: "https://www12.senado.leg.br/noticias/materias/2025/11/18/reforma-tributaria",
      imageUrl: null,
      resumo: "Líder do governo defende votação da reforma tributária até dezembro de 2025.",
    },
    sourceUrl: "https://www12.senado.leg.br/noticias",
    sourceName: "Agência Senado",
    engagementScore: 4100,
    likeCount: 324,
    dislikeCount: 156,
    publishedAt: "2025-11-18T16:45:00Z",
    createdAt: "2025-11-18T16:50:00Z",
  },
  {
    id: "post-5",
    politicianId: "p6",
    politician: MOCK_POLITICIANS[5],
    type: "gasto",
    title: "Flávio Bolsonaro registrou gasto de R$ 12.750,00 em passagens aéreas",
    summary:
      "O senador Flávio Bolsonaro (PL-RJ) registrou despesa de R$ 12.750,00 referente a passagens aéreas no trecho Rio de Janeiro–Brasília.",
    factData: {
      type: "gasto",
      categoria: "Passagens Aéreas",
      valor: 1275000,
      fornecedor: "LATAM Airlines Brasil",
      documento: "BPE 2025/56789",
      dataDocumento: "2025-11-05",
    },
    sourceUrl: "https://www6.senado.leg.br/transparencia/",
    sourceName: "Portal da Transparência - Senado",
    engagementScore: 5800,
    likeCount: 120,
    dislikeCount: 890,
    publishedAt: "2025-11-12T09:00:00Z",
    createdAt: "2025-11-12T09:05:00Z",
  },
  {
    id: "post-6",
    politicianId: "p5",
    politician: MOCK_POLITICIANS[4],
    type: "voto",
    title: "Erika Hilton votou NÃO na PEC 6/2025 (Redução da Maioridade Penal)",
    summary:
      "A deputada Erika Hilton (PSOL-SP) votou contrariamente à proposta que reduz a maioridade penal de 18 para 16 anos para crimes hediondos.",
    factData: {
      type: "voto",
      proposicaoId: "2410567",
      proposicaoTitulo: "PEC 6/2025",
      voto: "nao",
      resultado: "rejeitado",
      totalSim: 198,
      totalNao: 267,
      totalAbstencao: 8,
    },
    sourceUrl: "https://www.camara.leg.br/propostas-legislativas/2410567",
    sourceName: "Câmara dos Deputados",
    engagementScore: 9200,
    likeCount: 2100,
    dislikeCount: 450,
    publishedAt: "2025-11-22T20:15:00Z",
    createdAt: "2025-11-22T20:20:00Z",
  },
  {
    id: "post-7",
    politicianId: "p10",
    politician: MOCK_POLITICIANS[9],
    type: "projeto",
    title: "Marcel van Hattem apresentou PL 3890/2025 — Redução de Impostos sobre Tecnologia",
    summary:
      "O deputado Marcel van Hattem (NOVO-RS) apresentou projeto que reduz IPI e ICMS sobre equipamentos de tecnologia da informação fabricados no Brasil.",
    factData: {
      type: "projeto",
      proposicaoId: "2405678",
      siglaTipo: "PL",
      numero: 3890,
      ano: 2025,
      ementa: "Reduz alíquotas de IPI e ICMS sobre equipamentos de TI fabricados em território nacional.",
      situacao: "Tramitando",
      dataApresentacao: "2025-10-28",
    },
    sourceUrl: "https://www.camara.leg.br/propostas-legislativas/2405678",
    sourceName: "Câmara dos Deputados",
    engagementScore: 3900,
    likeCount: 567,
    dislikeCount: 89,
    publishedAt: "2025-10-28T11:30:00Z",
    createdAt: "2025-10-28T11:35:00Z",
  },
];

export const MOCK_TRENDS: TTrend[] = [
  { id: "t1", topic: "PEC 65/2023 — Autonomia do Banco Central", category: "voto", score: 9800, postCount: 47, relatedPostIds: ["post-1"], calculatedAt: "2025-11-22T00:00:00Z" },
  { id: "t2", topic: "Reforma Tributária — Regulamentação", category: "projeto", score: 8900, postCount: 38, relatedPostIds: ["post-4"], calculatedAt: "2025-11-22T00:00:00Z" },
  { id: "t3", topic: "Cota Parlamentar — Gastos de Novembro", category: "gasto", score: 7200, postCount: 156, relatedPostIds: ["post-2", "post-5"], calculatedAt: "2025-11-22T00:00:00Z" },
  { id: "t4", topic: "PEC 6/2025 — Maioridade Penal", category: "voto", score: 6800, postCount: 32, relatedPostIds: ["post-6"], calculatedAt: "2025-11-22T00:00:00Z" },
  { id: "t5", topic: "Orçamento 2026 — Emendas Parlamentares", category: "gasto", score: 6500, postCount: 89, relatedPostIds: [], calculatedAt: "2025-11-22T00:00:00Z" },
  { id: "t6", topic: "Trabalho por Aplicativo — Regulamentação", category: "projeto", score: 5900, postCount: 24, relatedPostIds: ["post-3"], calculatedAt: "2025-11-22T00:00:00Z" },
  { id: "t7", topic: "Marco da IA — Votação em Plenário", category: "voto", score: 5400, postCount: 19, relatedPostIds: [], calculatedAt: "2025-11-22T00:00:00Z" },
  { id: "t8", topic: "CPMI das Bets — Relatório Final", category: "noticia", score: 4800, postCount: 67, relatedPostIds: [], calculatedAt: "2025-11-22T00:00:00Z" },
  { id: "t9", topic: "Imposto sobre Grandes Fortunas", category: "projeto", score: 4200, postCount: 15, relatedPostIds: [], calculatedAt: "2025-11-22T00:00:00Z" },
  { id: "t10", topic: "Auxílio-Moradia Senadores — Transparência", category: "gasto", score: 3800, postCount: 41, relatedPostIds: [], calculatedAt: "2025-11-22T00:00:00Z" },
];

export const MOCK_NOTIFICATIONS: TNotification[] = [
  {
    id: "n1",
    userId: "user-1",
    type: "voto",
    title: "3 parlamentares que você segue votaram na PEC 65/2023",
    body: "Nikolas Ferreira votou SIM, Erika Hilton votou NÃO",
    data: { postIds: ["post-1", "post-6"], politicianIds: ["p1", "p5"] },
    isAggregated: true,
    aggregatedCount: 3,
    readAt: null,
    createdAt: "2025-11-22T20:30:00Z",
  },
  {
    id: "n2",
    userId: "user-1",
    type: "gasto",
    title: "Tabata Amaral registrou novo gasto",
    body: "R$ 4.280,00 em divulgação parlamentar",
    data: { postIds: ["post-2"], politicianIds: ["p2"] },
    isAggregated: false,
    aggregatedCount: 1,
    readAt: "2025-11-21T10:00:00Z",
    createdAt: "2025-11-20T14:10:00Z",
  },
  {
    id: "n3",
    userId: "user-1",
    type: "projeto",
    title: "Guilherme Boulos apresentou novo projeto de lei",
    body: "PL 4521/2025 — Regulamentação do Trabalho por Aplicativo",
    data: { postIds: ["post-3"], politicianIds: ["p4"] },
    isAggregated: false,
    aggregatedCount: 1,
    readAt: null,
    createdAt: "2025-11-10T10:15:00Z",
  },
  {
    id: "n4",
    userId: "user-1",
    type: "sistema",
    title: "Bem-vindo ao Politrack!",
    body: "Siga parlamentares para receber atualizações sobre votos, gastos e projetos de lei.",
    data: { url: "/explorar" },
    isAggregated: false,
    aggregatedCount: 1,
    readAt: "2025-11-01T08:00:00Z",
    createdAt: "2025-11-01T08:00:00Z",
  },
];

export const MOCK_NOTIFICATION_PREFERENCES: TNotificationPreferences = {
  userId: "user-1",
  gastos: true,
  votos: true,
  projetos: true,
  processos: true,
  sistema: true,
};

export const MOCK_SAVED_FOLDERS: TSavedFolder[] = [
  { id: "f1", userId: "user-1", name: "Votações Importantes", itemCount: 3, createdAt: "2025-11-01T00:00:00Z" },
  { id: "f2", userId: "user-1", name: "Gastos Suspeitos", itemCount: 2, createdAt: "2025-11-10T00:00:00Z" },
];

export const MOCK_PARTIES: TPartyCard[] = [
  { sigla: "PL", name: "Partido Liberal", memberCount: 99, governmentPosition: "oposicao" },
  { sigla: "PT", name: "Partido dos Trabalhadores", memberCount: 68, governmentPosition: "base" },
  { sigla: "MDB", name: "Movimento Democrático Brasileiro", memberCount: 44, governmentPosition: "base" },
  { sigla: "PSOL", name: "Partido Socialismo e Liberdade", memberCount: 14, governmentPosition: "base" },
  { sigla: "PSB", name: "Partido Socialista Brasileiro", memberCount: 14, governmentPosition: "base" },
  { sigla: "NOVO", name: "Partido Novo", memberCount: 3, governmentPosition: "independente" },
  { sigla: "AVANTE", name: "Avante", memberCount: 7, governmentPosition: "base" },
  { sigla: "PSD", name: "Partido Social Democrático", memberCount: 45, governmentPosition: "base" },
  { sigla: "REPUBLICANOS", name: "Republicanos", memberCount: 41, governmentPosition: "base" },
  { sigla: "PP", name: "Progressistas", memberCount: 50, governmentPosition: "base" },
];

// Helper to find politician by slug
export function findPoliticianBySlug(slug: string): TPoliticianCard | undefined {
  return MOCK_POLITICIANS.find((p) => p.slug === slug);
}

// Helper to get posts by politician
export function getPostsByPolitician(politicianId: string): TPost[] {
  return MOCK_POSTS.filter((p) => p.politicianId === politicianId);
}

// Helper to get posts by type
export function getPostsByType(type: PostType): TPost[] {
  return MOCK_POSTS.filter((p) => p.type === type);
}
