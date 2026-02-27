import { Vote, Receipt, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const CATEGORY_CONFIG = {
  voto: {
    icon: Vote,
    label: "Votação",
    variant: "voto" as const,
    color: "#A855F7",
  },
  gasto: {
    icon: Receipt,
    label: "Gasto Público",
    variant: "gasto" as const,
    color: "#FF9800",
  },
  projeto: {
    icon: FileText,
    label: "Projeto de Lei",
    variant: "projeto" as const,
    color: "#1D9BF0",
  },
};

interface VoteData {
  sim: number;
  nao: number;
  abs: number;
}

interface ValueData {
  label: string;
  value: string;
  color?: string;
}

interface FactBoxProps {
  type: "voto" | "gasto" | "projeto";
  summary: string;
  result?: string;
  votes?: VoteData;
  valueDisplay?: ValueData;
  source: string;
}

export function FactBox({
  type,
  summary,
  result,
  votes,
  valueDisplay,
  source,
}: FactBoxProps): React.ReactElement {
  const cat = CATEGORY_CONFIG[type];
  const Icon = cat.icon;

  const total = votes ? votes.sim + votes.nao + votes.abs : 0;
  const simPct = votes ? (votes.sim / total) * 100 : 0;
  const naoPct = votes ? (votes.nao / total) * 100 : 0;

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--surface-divider)]">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-[var(--surface-divider)] bg-surface-secondary px-3.5 py-2.5">
        <span
          className="inline-flex h-6 w-6 items-center justify-center rounded-full"
          style={{
            color: cat.color,
            backgroundColor: cat.color + "14",
          }}
        >
          <Icon size={13} strokeWidth={1.75} />
        </span>
        <Badge variant={cat.variant}>{cat.label}</Badge>
        {result && (
          <Badge
            variant={result === "Aprovado" ? "success" : "error"}
            dot
          >
            {result}
          </Badge>
        )}
      </div>

      {/* Body */}
      <div className="px-3.5 py-3">
        <p className="text-sm leading-relaxed text-text-secondary">
          {summary}
        </p>

        {/* Vote bar */}
        {votes && (
          <div className="mt-3">
            <div className="mb-1.5 flex gap-4 text-xs font-semibold">
              <span className="text-success-text">SIM {votes.sim}</span>
              <span className="text-error-text">NÃO {votes.nao}</span>
              <span className="text-text-tertiary">ABS {votes.abs}</span>
            </div>
            <div className="flex h-2 gap-0.5 overflow-hidden rounded-full">
              <div
                className="rounded-full transition-[width] duration-500"
                style={{
                  width: `${simPct}%`,
                  background: "linear-gradient(90deg, #00BA7C, #34d399)",
                }}
              />
              <div
                className="rounded-full transition-[width] duration-500"
                style={{
                  width: `${naoPct}%`,
                  background: "linear-gradient(90deg, #F91880, #f472b6)",
                }}
              />
              <div className="flex-1 rounded-full bg-gray-100" />
            </div>
          </div>
        )}

        {/* Value display */}
        {valueDisplay && (
          <div className="mt-3 flex items-center justify-between rounded-xl bg-surface-secondary px-3.5 py-2.5">
            <span className="text-sm text-text-secondary">
              {valueDisplay.label}
            </span>
            <span
              className="text-base font-bold tracking-tight"
              style={{ color: valueDisplay.color || "var(--text-primary)" }}
            >
              {valueDisplay.value}
            </span>
          </div>
        )}
      </div>

      {/* Source */}
      <div className="px-3.5 pb-2.5 pt-1 text-xs text-text-placeholder">
        Fonte: {source}
      </div>
    </div>
  );
}
