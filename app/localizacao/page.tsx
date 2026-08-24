import type { Metadata } from "next";
import { Clock, MapPin, Navigation, ParkingSquare, Footprints, type LucideIcon } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { RevealStagger, RevealItem, SectionReveal } from "@/components/ui/SectionReveal";
import { siteConfig, buildMapsLink, buildMapsEmbedSrc } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Localização",
  description: `Encontre a Clínica Santé em ${siteConfig.address.full}.`,
};

interface InfoCard {
  icon: LucideIcon;
  title: string;
  body?: React.ReactNode;
  hours?: boolean;
  cta?: boolean;
}

const infoCards: InfoCard[] = [
  {
    icon: MapPin,
    title: "Clínica Santé",
    body: (
      <>
        {siteConfig.address.street}
        <br />
        {siteConfig.address.city} – {siteConfig.address.state}
        <br />
        CEP {siteConfig.address.zip}
      </>
    ),
    cta: true,
  },
  {
    icon: Clock,
    title: "Horário de atendimento",
    body: null,
    hours: true,
  },
  {
    icon: ParkingSquare,
    title: "Acesso e proximidades",
    body: (
      <>
        Região central com opções de estacionamento nas proximidades e fácil acesso por
        transporte público. <span className="text-xs text-warm-500/80">(informação demonstrativa)</span>
      </>
    ),
  },
  {
    icon: Footprints,
    title: "Fácil de chegar",
    body: (
      <>
        A curta distância a pé de comércios e pontos de referência do Centro de Cachoeiro.{" "}
        <span className="text-xs text-warm-500/80">(informação demonstrativa)</span>
      </>
    ),
  },
];

export default function LocalizacaoPage() {
  return (
    <>
      <PageHero
        eyebrow="Localização"
        title="Fácil de encontrar, no Centro de Cachoeiro"
        description="Estamos localizados em um endereço central, de fácil acesso para consultas e exames."
      />

      <section className="relative overflow-hidden py-20 sm:py-28">
        <div
          aria-hidden
          className="absolute -left-32 bottom-0 size-80 rounded-full bg-sante-sage-light blur-3xl"
        />

        <Container className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <RevealStagger className="flex flex-col gap-5">
            {infoCards.map((card) => (
              <RevealItem key={card.title}>
                <div className="group rounded-2xl border border-warm-200 bg-white p-7 transition-colors duration-300 hover:border-sante-primary/40">
                  <span className="flex size-11 items-center justify-center rounded-full bg-sante-sage-light text-sante-primary transition-transform duration-300 group-hover:scale-110">
                    <card.icon className="size-5" />
                  </span>
                  <p className="mt-4 font-display text-lg font-semibold text-sante-deep">
                    {card.title}
                  </p>
                  {card.hours ? (
                    <ul className="mt-3 space-y-2 text-sm text-warm-500">
                      {siteConfig.hours.map((h) => (
                        <li key={h.days} className="flex justify-between gap-4">
                          <span>{h.days}</span>
                          <span className="font-medium text-warm-700">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-sm leading-relaxed text-warm-500">{card.body}</p>
                  )}
                  {card.cta && (
                    <div className="mt-5">
                      <Button href={buildMapsLink()} external icon={<Navigation className="size-4" />} iconPosition="left">
                        Abrir no Google Maps
                      </Button>
                    </div>
                  )}
                </div>
              </RevealItem>
            ))}
          </RevealStagger>

          <SectionReveal
            delay={0.1}
            className="relative min-h-[420px] overflow-hidden rounded-[2rem] shadow-xl shadow-sante-deep/10 lg:min-h-full"
          >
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
