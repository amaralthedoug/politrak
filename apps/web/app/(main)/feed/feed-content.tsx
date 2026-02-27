"use client";

import { useState } from "react";
import { PostCard, type PostData } from "@/components/feed/post-card";

const TABS = [
  { id: "tudo", label: "Tudo" },
  { id: "seguindo", label: "Seguindo" },
  { id: "noticias", label: "Notícias" },
] as const;

const SAMPLE_POSTS: PostData[] = [
  {
    name: "Nikolas Ferreira",
    slug: "nikolas.ferreira",
    party: "PL",
    uf: "MG",
    time: "2h",
    type: "voto",
    title: "Votou SIM na PEC 65/2023 — Autonomia do Banco Central",
    summary:
      "Deputado votou favoravelmente à PEC que transforma o Banco Central em empresa pública de natureza especial, conferindo autonomia financeira e orçamentária à instituição.",
    result: "Aprovado",
    votes: { s: 344, n: 89, a: 12 },
    source: "Câmara dos Deputados",
    likes: 1243,
    dislikes: 89,
  },
  {
    name: "Tabata Amaral",
    slug: "tabata.amaral",
    party: "PSB",
    uf: "SP",
    time: "5h",
    type: "gasto",
    title: "Registrou gasto de R$ 4.280,00 em divulgação de atividade parlamentar",
    summary:
      "Despesa com cota parlamentar (CEAP) referente a serviços gráficos para divulgação de atividade em São Paulo.",
    val: "R$ 4.280,00",
    valLabel: "Valor da despesa",
    valColor: "#FF9800",
    source: "CEAP — Câmara dos Deputados",
    likes: 56,
    dislikes: 234,
  },
  {
    name: "Guilherme Boulos",
    slug: "guilherme.boulos",
    party: "PSOL",
    uf: "SP",
    time: "8h",
    type: "projeto",
    title: "Apresentou PL 4521/2025 — Regulamentação do Trabalho por Aplicativo",
    summary:
      "Projeto estabelece direitos mínimos para motoristas e entregadores de plataformas digitais, incluindo remuneração mínima por hora e cobertura previdenciária obrigatória.",
    val: "Tramitando",
    valLabel: "Situação",
    source: "Câmara dos Deputados",
    likes: 892,
    dislikes: 341,
  },
  {
    name: "Erika Hilton",
    slug: "erika.hilton",
    party: "PSOL",
    uf: "SP",
    time: "12h",
    type: "voto",
    title: "Votou NÃO na PEC 6/2025 — Redução da Maioridade Penal",
    summary:
      "Deputada votou contrariamente à proposta que reduz a maioridade penal de 18 para 16 anos para crimes hediondos.",
    result: "Rejeitado",
    votes: { s: 198, n: 267, a: 8 },
    source: "Câmara dos Deputados",
    likes: 2100,
    dislikes: 450,
  },
];

function FeedTab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative flex-1 cursor-pointer border-none bg-transparent py-4 text-[15px] transition-colors duration-150 hover:bg-black/[0.03] dark:hover:bg-white/[0.03] ${
        active
          ? "font-bold text-text-primary"
          : "font-medium text-text-secondary"
      }`}
    >
      {label}
      {active && (
        <span className="absolute bottom-0 left-1/2 h-1 w-14 -translate-x-1/2 rounded-full bg-brand" />
      )}
    </button>
  );
}

export function FeedContent(): React.ReactElement {
  const [activeTab, setActiveTab] = useState("tudo");

  return (
    <div>
      {/* Sticky header */}
      <div className="sticky top-0 z-10 bg-white/85 backdrop-blur-[12px] dark:bg-[rgba(0,0,0,0.85)]">
        <div className="px-4 pt-3.5">
          <h1 className="text-xl font-extrabold tracking-tight text-text-primary">
            Feed
          </h1>
        </div>
        <div className="mt-1 flex border-b border-[var(--surface-divider)]">
          {TABS.map((tab) => (
            <FeedTab
              key={tab.id}
              label={tab.label}
              active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            />
          ))}
        </div>
      </div>

      {/* Posts */}
      {SAMPLE_POSTS.map((post, i) => (
        <PostCard key={i} d={post} />
      ))}

      {/* Loading spinner */}
      <div className="py-8 text-center">
        <div className="mx-auto h-7 w-7 animate-spin rounded-full border-3 border-[var(--surface-divider)] border-t-brand" />
      </div>
    </div>
  );
}
