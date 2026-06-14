import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "muapi CLI — genereer afbeeldingen, video en audio vanuit je terminal",
  description:
    "Eén CLI voor 40+ generatieve modellen. Agent-first: JSON-output, jq-filters, semantische exit-codes, MCP-server.",
  openGraph: {
    title: "muapi CLI — genereer afbeeldingen, video en audio vanuit je terminal",
    description:
      "Eén CLI voor 40+ generatieve modellen. Agent-first: JSON-output, jq-filters, semantische exit-codes, MCP-server.",
    locale: "nl_NL",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className="min-h-screen flex flex-col antialiased bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
