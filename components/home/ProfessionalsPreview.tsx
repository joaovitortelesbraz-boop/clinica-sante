import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProfessionalCard } from "@/components/cards/ProfessionalCard";
import { RevealStagger, RevealItem } from "@/components/ui/SectionReveal";
import { professionals } from "@/data/professionals";

export function ProfessionalsPreview() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Profissionais"
            title="Uma equipe pronta para cuidar de você"
            description="Profissionais dedicados, com atendimento próximo e comunicação clara em cada consulta."
          />
          <Link
            href="/profissionais"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-sante-deep hover:text-sante-primary"
          >
            Ver toda a equipe
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {professionals.map((p) => (
            <RevealItem key={p.slug}>
              <ProfessionalCard professional={p} />
            </RevealItem>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}
