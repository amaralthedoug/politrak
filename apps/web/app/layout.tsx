import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Politrack — Monitoramento Parlamentar",
    template: "%s | Politrack",
  },
  description:
    "Acompanhe seus representantes: votos, gastos, projetos de lei e notícias do Congresso Nacional em tempo real.",
};

const clerkKeyAvailable =
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
  !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.includes("placeholder");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  const content = (
    <html lang="pt-BR" className={inter.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );

  if (clerkKeyAvailable) {
    return <ClerkProvider>{content}</ClerkProvider>;
  }

  return content;
}
