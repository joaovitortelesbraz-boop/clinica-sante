import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { PageTransition } from "@/components/layout/PageTransition";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/data/siteConfig";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Clínica Santé | Saúde e cuidado em Cachoeiro de Itapemirim",
    template: "%s | Clínica Santé",
  },
  description:
    "Especialidades médicas, exames e atendimento humanizado reunidos em um só lugar, no Centro de Cachoeiro de Itapemirim – ES.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Clínica Santé",
    title: "Clínica Santé | Saúde e cuidado em Cachoeiro de Itapemirim",
    description:
      "Especialidades médicas, exames e atendimento humanizado reunidos em um só lugar.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-sante-offwhite antialiased">
        <SkipToContent />
        <Header />
        <main id="main-content" className="flex flex-1 flex-col">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
