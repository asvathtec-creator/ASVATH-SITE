import type { Metadata } from "next";
import "@asvath/design-tokens/tokens.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASVATH — Administração",
  description: "Painel administrativo ASVATH (acesso restrito).",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  );
}
