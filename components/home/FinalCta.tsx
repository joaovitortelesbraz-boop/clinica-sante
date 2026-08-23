import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { buildWhatsAppLink } from "@/data/siteConfig";

export function FinalCta() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionReveal className="relative overflow-hidden rounded-[2.5rem] bg-sante-primary px-8 py-16 text-center sm:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-sante-deep/30 blur-3xl"
          />
          <h2 className="relative mx-auto max-w-2xl text-balance font-display text-3xl font-semibold text-white sm:text-4xl">
            Sua saúde merece atenção em cada detalhe.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-balance text-white/85">
            Entre em contato com nossa equipe e saiba mais sobre consultas, exames e
            atendimentos.
          </p>
          <div className="relative mt-9 flex justify-center">
            <Button
              href={buildWhatsAppLink("Olá! Gostaria de falar com a Clínica Santé.")}
              external
              variant="secondary"
              icon={<MessageCircle className="size-4" />}
              iconPosition="left"
              className="border-transparent bg-white text-sante-deep hover:bg-white/90"
            >
              Falar com a Clínica Santé
            </Button>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
