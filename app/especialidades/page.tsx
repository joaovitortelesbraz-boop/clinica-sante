import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SpecialtyAccordionCard } from "@/components/cards/SpecialtyAccordionCard";
import { RevealStagger, RevealItem } from "@/components/ui/SectionReveal";
import { specialties } from "@/data/specialties";

export const metadata: Metadata = {
  title: "Especialidades",
  description:
    "Conheça as especialidades médicas da Clínica Santé: otorrinolaringologia, gastroenterologia, psicologia, saúde auditiva, fonoaudiologia e clínica médica.",
};

export default function EspecialidadesPage() {
  return (
    <>
      <PageHero
        eyebrow="Especialidades"
        title="Cuidado especializado, em um só lugar"
        description="Uma equipe multidisciplinar reunida para acompanhar sua saúde com profundidade técnica e atenção humana. Toque em cada especialidade para saber mais."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <RevealStagger className="grid gap-6 sm:grid-cols-2">
            {specialties.map((s, i) => (
              <RevealItem key={s.slug}>
                <SpecialtyAccordionCard specialty={s} offset={i % 2 === 1} />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>
    </>
  );
}
