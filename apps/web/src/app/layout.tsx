import type { Metadata } from "next";
import "@asvath/design-tokens/tokens.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASVATH",
  description: "Portal corporativo ASVATH — Namibe, Angola.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  );
}
