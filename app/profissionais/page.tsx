import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ProfessionalCard } from "@/components/cards/ProfessionalCard";
import { RevealStagger, RevealItem } from "@/components/ui/SectionReveal";
import { professionals } from "@/data/professionals";

export const metadata: Metadata = {
  title: "Profissionais",
  description:
    "Conheça a equipe multidisciplinar da Clínica Santé, em Cachoeiro de Itapemirim – ES.",
};

export default function ProfissionaisPage() {
  return (
    <>
      <PageHero
        eyebrow="Profissionais"
        title="Uma equipe pronta para cuidar de você"
        description="Profissionais dedicados a cada especialidade, com atendimento próximo e comunicação clara em todas as etapas."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <RevealStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {professionals.map((p) => (
              <RevealItem key={p.slug}>
                <ProfessionalCard professional={p} />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>
    </>
  );
}
