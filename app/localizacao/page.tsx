import type { Metadata } from "next";
import { Clock, MapPin, Navigation, ParkingSquare } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { siteConfig, buildMapsLink, buildMapsEmbedSrc } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Localização",
  description: `Encontre a Clínica Santé em ${siteConfig.address.full}.`,
};

export default function LocalizacaoPage() {
  return (
    <>
      <PageHero
        eyebrow="Localização"
        title="Fácil de encontrar, no Centro de Cachoeiro"
        description="Estamos localizados em um endereço central, de fácil acesso para consultas e exames."
      />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <SectionReveal className="flex flex-col gap-6">
            <div className="rounded-2xl border border-warm-200 bg-white p-7">
              <span className="flex size-11 items-center justify-center rounded-full bg-sante-sage-light text-sante-primary">
                <MapPin className="size-5" />
              </span>
              <p className="mt-4 font-display text-lg font-semibold text-sante-deep">
                Clínica Santé
              </p>
              <p className="mt-1 text-sm leading-relaxed text-warm-500">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city} – {siteConfig.address.state}
                <br />
                CEP {siteConfig.address.zip}
              </p>
              <div className="mt-5">
                <Button
                  href={buildMapsLink()}
                  external
                  icon={<Navigation className="size-4" />}
                  iconPosition="left"
                >
                  Abrir no Google Maps
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-warm-200 bg-white p-7">
              <span className="flex size-11 items-center justify-center rounded-full bg-sante-sage-light text-sante-primary">
                <Clock className="size-5" />
              </span>
              <p className="mt-4 font-display text-lg font-semibold text-sante-deep">
                Horário de atendimento
              </p>
              <ul className="mt-3 space-y-2 text-sm text-warm-500">
                {siteConfig.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="font-medium text-warm-700">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-warm-200 bg-white p-7">
              <span className="flex size-11 items-center justify-center rounded-full bg-sante-sage-light text-sante-primary">
                <ParkingSquare className="size-5" />
              </span>
              <p className="mt-4 font-display text-lg font-semibold text-sante-deep">
                Acesso e proximidades
              </p>
              <p className="mt-2 text-sm leading-relaxed text-warm-500">
                Região central com opções de estacionamento nas proximidades e fácil acesso por
                transporte público.{" "}
                <span className="text-xs text-warm-500/80">(informação demonstrativa)</span>
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1} className="relative min-h-[420px] overflow-hidden rounded-[2rem] shadow-xl shadow-sante-deep/10 lg:min-h-full">
            <iframe
              title="Mapa de localização da Clínica Santé"
              src={buildMapsEmbedSrc()}
              className="absolute inset-0 size-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </SectionReveal>
        </Container>
      </section>
    </>
  );
}
