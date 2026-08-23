import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExamCard } from "@/components/cards/ExamCard";
import { RevealStagger, RevealItem } from "@/components/ui/SectionReveal";
import { exams } from "@/data/exams";

export function ExamsPreview() {
  const featured = exams.slice(0, 4);

  return (
    <section className="bg-sante-sage-light/60 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Exames"
            title="Exames especializados, com orientação clara"
            description="Investigação precisa para apoiar o diagnóstico e o acompanhamento contínuo da sua saúde."
          />
          <Link
            href="/exames"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-sante-deep hover:text-sante-primary"
          >
            Ver todos os exames
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((exam, i) => (
            <RevealItem key={exam.slug}>
              <ExamCard exam={exam} index={i} />
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
