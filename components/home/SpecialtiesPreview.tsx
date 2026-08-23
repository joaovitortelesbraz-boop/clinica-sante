import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpecialtyCard } from "@/components/cards/SpecialtyCard";
import { RevealStagger, RevealItem } from "@/components/ui/SectionReveal";
import { specialties } from "@/data/specialties";

export function SpecialtiesPreview() {
  const featured = specialties.slice(0, 3);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Especialidades"
            title="Cuidado especializado para cada necessidade"
            description="Uma equipe multidisciplinar para acompanhar sua saúde com atenção e profundidade técnica."
          />
          <Link
            href="/especialidades"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-sante-deep hover:text-sante-primary"
          >
            Ver todas as especialidades
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((s) => (
            <RevealItem key={s.slug}>
              <SpecialtyCard specialty={s} ctaHref="/especialidades" />
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
