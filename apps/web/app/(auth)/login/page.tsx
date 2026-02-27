import type { Metadata } from "next";
import { LogIn } from "lucide-react";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Faça login na Politrack para acompanhar seus representantes.",
};

export default function LoginPage(): React.ReactElement {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-page px-4">
      <div className="w-full max-w-[400px] text-center">
        <div className="mb-8">
          <h1 className="text-display-sm text-brand font-bold mb-2">
            Politrack
          </h1>
          <p className="text-body-md">
            Acompanhe seus representantes no Congresso Nacional
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 rounded-lg border border-surface-divider p-8">
          <LogIn
            className="h-8 w-8 text-text-tertiary"
            strokeWidth={1.75}
          />
          <p className="text-body-lg text-text-secondary">
            Autenticação via Clerk será ativada com as chaves de API
          </p>
        </div>
      </div>
    </div>
  );
}
