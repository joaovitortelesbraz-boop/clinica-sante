import Image from "next/image";
import { HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { aboutImage } from "@/data/gallery";

const points = [
  { icon: HeartHandshake, text: "Atendimento humanizado, do primeiro contato ao retorno" },
  { icon: Users, text: "Equipe multidisciplinar trabalhando de forma integrada" },
  { icon: ShieldCheck, text: "Acompanhamento individualizado em cada etapa do cuidado" },
];

export function AboutPreview() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <SectionReveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[2rem] shadow-xl shadow-sante-deep/10">
            <Image
              src={aboutImage.src}
              alt={aboutImage.alt}
              fill
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover"
            />
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1} className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Sobre a Clínica"
            title="Saúde, cuidado e confiança em um só lugar"
            description="Reunimos especialidades médicas, exames e uma equipe multidisciplinar experiente para oferecer um acompanhamento completo e individualizado — com a estrutura e a atenção que cada paciente merece."
          />
          <ul className="mt-7 space-y-4">
            {points.map((p) => (
              <li key={p.text} className="flex items-start gap-3 text-sm text-warm-700">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-sante-sage-light text-sante-primary">
                  <p.icon className="size-4" />
                </span>
                <span className="pt-1.5 leading-relaxed">{p.text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <Button href="/clinica">Conheça a Clínica Santé</Button>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
