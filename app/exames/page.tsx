import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { ExamsExplorer } from "@/components/exams/ExamsExplorer";
import { exams } from "@/data/exams";

export const metadata: Metadata = {
  title: "Exames",
  description:
    "Exames especializados na Clínica Santé: audiometria, impedanciometria, BERA, emissões otoacústicas, avaliação vestibular e endoscopia digestiva alta.",
};

export default function ExamesPage() {
  return (
    <>
      <PageHero
        eyebrow="Exames"
        title="Exames especializados, com orientação clara"
        description="Investigação precisa para apoiar o diagnóstico e o acompanhamento contínuo da sua saúde. Selecione um exame ao lado para ver os detalhes."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <SectionReveal>
            <ExamsExplorer exams={exams} />
          </SectionReveal>

          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-warm-500">
            As informações acima têm caráter informativo e não substituem a avaliação de um
            profissional de saúde. Preparos e indicações variam conforme cada caso — confirme
            sempre as orientações com nossa equipe no momento do agendamento.
          </p>
        </Container>
      </section>
    </>
  );
}
