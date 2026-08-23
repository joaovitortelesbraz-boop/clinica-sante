import { Container } from "@/components/ui/Container";
import { SectionReveal } from "@/components/ui/SectionReveal";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-warm-200 bg-sante-sage-light/50 py-16 sm:py-24">
      <div
        aria-hidden
        className="absolute -right-24 -top-24 size-72 rounded-full bg-sante-sage/20 blur-3xl"
      />
      <Container className="relative">
        <SectionReveal>
          <span className="text-xs font-semibold uppercase tracking-wider text-sante-primary">
            {eyebrow}
          </span>
          <h1 className="mt-3 max-w-2xl text-balance font-display text-4xl font-semibold text-sante-deep sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-balance text-lg leading-relaxed text-warm-500">
            {description}
          </p>
        </SectionReveal>
      </Container>
    </section>
  );
}
