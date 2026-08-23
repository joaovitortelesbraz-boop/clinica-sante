import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SpecialtyCard } from "@/components/cards/SpecialtyCard";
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
        description="Uma equipe multidisciplinar reunida para acompanhar sua saúde com profundidade técnica e atenção humana."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <RevealStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((s) => (
              <RevealItem key={s.slug}>
                <SpecialtyCard specialty={s} long />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>
    </>
  );
}
