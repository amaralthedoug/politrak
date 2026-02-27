import type { Metadata } from "next";
import { Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Explorar",
  description:
    "Descubra parlamentares, votações, projetos de lei e tendências do Congresso Nacional.",
};

export default function ExplorarPage(): React.ReactElement {
  return (
    <div>
      {/* Sticky header */}
      <div className="sticky top-0 z-10 border-b border-[var(--surface-divider)] bg-white/85 px-4 py-3.5 backdrop-blur-[12px] dark:bg-[rgba(0,0,0,0.85)]">
        <h1 className="text-xl font-extrabold tracking-tight text-text-primary">
          Explorar
        </h1>
      </div>

      {/* Empty state */}
      <div className="flex flex-col items-center justify-center px-4 py-20">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-subtle">
          <Compass className="h-6 w-6 text-brand" strokeWidth={1.75} />
        </div>
        <h2 className="text-xl font-extrabold tracking-tight text-text-primary mb-1">
          Explorar
        </h2>
        <p className="max-w-[300px] text-center text-sm text-text-secondary">
          Busque por nome, partido ou estado para encontrar representantes e
          acompanhar a atividade legislativa.
        </p>
      </div>
    </div>
  );
}
