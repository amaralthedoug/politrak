"use client";

import { Search } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";

const TRENDS = [
  { rank: 1, topic: "PEC 65/2023 — Autonomia do BC", count: "2.847" },
  { rank: 2, topic: "Reforma Tributária — Regulamentação", count: "1.523" },
  { rank: 3, topic: "Cota Parlamentar — Gastos Nov/2025", count: "986" },
  { rank: 4, topic: "Marco da IA — Votação em Plenário", count: "741" },
  { rank: 5, topic: "CPMI das Bets — Relatório Final", count: "634" },
];

const FOLLOW_SUGGESTIONS = [
  { name: "Marcel van Hattem", party: "NOVO", uf: "RS", role: "Deputado" },
  { name: "Simone Tebet", party: "MDB", uf: "MS", role: "Senadora" },
  { name: "Randolfe Rodrigues", party: "PT", uf: "AP", role: "Senador" },
];

function TrendItem({
  rank,
  topic,
  count,
}: {
  rank: number;
  topic: string;
  count: string;
}) {
  return (
    <div className="cursor-pointer px-4 py-3 transition-colors duration-100 hover:bg-black/[0.03] dark:hover:bg-white/[0.03]">
      <div className="text-sm text-text-secondary">
        {rank} · Congresso Nacional
      </div>
      <div className="mt-0.5 text-[15px] font-bold leading-snug text-text-primary">
        {topic}
      </div>
      <div className="mt-0.5 text-sm text-text-secondary">
        {count} publicações
      </div>
    </div>
  );
}

function FollowCard({
  name,
  party,
  uf,
  role,
}: {
  name: string;
  party: string;
  uf: string;
  role: string;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <Avatar name={name} size="md" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] font-bold text-text-primary">
          {name}
        </div>
        <div className="text-sm text-text-secondary">
          {party} · {uf} · {role}
        </div>
      </div>
      <button className="cursor-pointer whitespace-nowrap rounded-full border-none bg-[#0F1419] px-5 py-2 text-sm font-bold text-white transition-opacity duration-150 hover:opacity-80 dark:bg-[#F7F9FA] dark:text-[#0F1419]">
        Seguir
      </button>
    </div>
  );
}

export function AsideBar(): React.ReactElement {
  return (
    <aside className="fixed right-0 top-0 bottom-0 z-20 hidden w-[350px] overflow-y-auto bg-white px-6 py-2 lg:block dark:bg-[var(--surface-page)]">
      {/* Search pill */}
      <div
        className="mt-2 mb-5 flex items-center gap-3 rounded-full bg-surface-secondary px-4 py-3 transition-colors focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-400 dark:focus-within:bg-[var(--surface-card)]"
        tabIndex={-1}
      >
        <Search size={20} strokeWidth={1.75} className="shrink-0 text-text-secondary" />
        <input
          type="search"
          placeholder="Buscar parlamentares, partidos..."
          className="w-full border-none bg-transparent text-[15px] text-text-primary outline-none placeholder:text-text-placeholder"
        />
      </div>

      {/* Trends card */}
      <div className="mb-4 overflow-hidden rounded-2xl border border-[var(--surface-divider)]">
        <div className="px-4 py-3.5">
          <h2 className="text-xl font-extrabold tracking-tight text-text-primary">
            Tendências
          </h2>
        </div>
        {TRENDS.map((trend) => (
          <TrendItem key={trend.rank} {...trend} />
        ))}
        <div className="px-4 py-3.5">
          <span className="cursor-pointer text-[15px] font-medium text-brand">
            Ver todas as 50 tendências
          </span>
        </div>
      </div>

      {/* Who to follow card */}
      <div className="overflow-hidden rounded-2xl border border-[var(--surface-divider)]">
        <div className="px-4 py-3.5">
          <h2 className="text-xl font-extrabold tracking-tight text-text-primary">
            Quem seguir
          </h2>
        </div>
        {FOLLOW_SUGGESTIONS.map((person) => (
          <FollowCard key={person.name} {...person} />
        ))}
        <div className="px-4 py-3.5">
          <span className="cursor-pointer text-[15px] font-medium text-brand">
            Ver mais sugestões
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="px-1 py-4 text-xs leading-loose text-text-placeholder">
        Termos · Privacidade · Sobre · Acessibilidade
        <br />© 2026 Politrack
      </div>
    </aside>
  );
}
