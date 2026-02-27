import type { Metadata } from "next";
import { UserPlus } from "lucide-react";

export const metadata: Metadata = {
  title: "Criar Conta",
  description:
    "Crie sua conta na Politrack e comece a monitorar parlamentares.",
};

export default function CadastroPage(): React.ReactElement {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-page px-4">
      <div className="w-full max-w-[400px] text-center">
        <div className="mb-8">
          <h1 className="text-display-sm text-brand font-bold mb-2">
            Politrack
          </h1>
          <p className="text-body-md">
            Crie sua conta e acompanhe o Congresso Nacional
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 rounded-lg border border-surface-divider p-8">
          <UserPlus
            className="h-8 w-8 text-text-tertiary"
            strokeWidth={1.75}
          />
          <p className="text-body-lg text-text-secondary">
            Cadastro via Clerk será ativado com as chaves de API
          </p>
        </div>
      </div>
    </div>
  );
}
