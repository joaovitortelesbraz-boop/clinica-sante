import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ExamCard } from "@/components/cards/ExamCard";
import { RevealStagger, RevealItem } from "@/components/ui/SectionReveal";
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
        description="Investigação precisa para apoiar o diagnóstico e o acompanhamento contínuo da sua saúde, com linguagem acessível em cada etapa."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <RevealStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {exams.map((exam, i) => (
              <RevealItem key={exam.slug}>
                <ExamCard exam={exam} index={i} />
              </RevealItem>
            ))}
          </RevealStagger>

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
