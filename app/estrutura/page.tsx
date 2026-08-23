import type { Metadata } from "next";
import { Accessibility, Sofa, Wrench, Building2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DifferentialCard } from "@/components/cards/DifferentialCard";
import { RevealStagger, RevealItem } from "@/components/ui/SectionReveal";
import { StructureGallery } from "@/components/gallery/StructureGallery";
import { galleryImages } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Estrutura",
  description:
    "Conheça a estrutura da Clínica Santé: recepção, consultórios equipados e salas de exame pensados para o conforto do paciente.",
};

const highlights = [
  {
    icon: Sofa,
    title: "Conforto em cada ambiente",
    description: "Salas de espera claras e acolhedoras, pensadas para reduzir a ansiedade da visita.",
  },
  {
    icon: Wrench,
    title: "Equipamentos organizados",
    description: "Consultórios e salas de exame equipados e mantidos com rigor técnico.",
  },
  {
    icon: Accessibility,
    title: "Acessibilidade",
    description: "Ambientes preparados para receber pacientes com diferentes necessidades.",
  },
  {
    icon: Building2,
    title: "Localização central",
    description: "Estrutura de fácil acesso, no Centro de Cachoeiro de Itapemirim.",
  },
];

export default function EstruturaPage() {
  return (
    <>
      <PageHero
        eyebrow="Estrutura"
        title="Um ambiente pensado para o seu conforto"
        description="Da recepção aos consultórios, cada espaço da Clínica Santé foi organizado para tornar sua visita mais tranquila e eficiente."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <StructureGallery images={galleryImages} />
        </Container>
      </section>

      <section className="bg-sante-sage-light/60 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Diferenciais"
            title="Estrutura completa, do início ao fim do atendimento"
            align="center"
            className="mx-auto"
          />
          <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <RevealItem key={h.title}>
                <DifferentialCard {...h} />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>
    </>
  );
}
