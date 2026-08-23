import type { Metadata } from "next";
import Image from "next/image";
import {
  HeartHandshake,
  ShieldCheck,
  Award,
  Users,
  Clock,
  Sparkles,
  Stethoscope,
  Building2,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DifferentialCard } from "@/components/cards/DifferentialCard";
import { SectionReveal, RevealStagger, RevealItem } from "@/components/ui/SectionReveal";
import { aboutImage } from "@/data/gallery";

export const metadata: Metadata = {
  title: "A Clínica",
  description:
    "Conheça a história, o propósito e os diferenciais da Clínica Santé, em Cachoeiro de Itapemirim – ES.",
};

const pillars = [
  {
    icon: HeartHandshake,
    title: "Cuidado humanizado",
    description: "Cada paciente é ouvido com atenção, sem pressa, em um ambiente acolhedor.",
  },
  {
    icon: ShieldCheck,
    title: "Confiança",
    description: "Relações construídas com transparência, ética e comunicação clara.",
  },
  {
    icon: Award,
    title: "Excelência",
    description: "Compromisso contínuo com a qualidade técnica em cada atendimento.",
  },
  {
    icon: Users,
    title: "Atendimento integrado",
    description: "Especialidades que conversam entre si para um cuidado mais completo.",
  },
];

const differentials = [
  {
    icon: Stethoscope,
    title: "Equipe multidisciplinar",
    description: "Especialidades médicas e complementares reunidas em um único endereço.",
  },
  {
    icon: Building2,
    title: "Estrutura pensada para o paciente",
    description: "Ambientes confortáveis, organizados e preparados para todos os públicos.",
  },
  {
    icon: Clock,
    title: "Agilidade no atendimento",
    description: "Agendamento facilitado e organização que respeita o seu tempo.",
  },
  {
    icon: Sparkles,
    title: "Experiência acolhedora",
    description: "Do primeiro contato ao retorno, cuidado em cada detalhe da jornada.",
  },
];

export default function ClinicaPage() {
  return (
    <>
      <PageHero
        eyebrow="A Clínica"
        title="Um novo jeito de cuidar da sua saúde"
        description="A Clínica Santé nasceu para reunir especialidades médicas, exames e um atendimento verdadeiramente humano em um só endereço, no coração de Cachoeiro de Itapemirim."
      />

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <SectionReveal className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="Nossa história"
              title="Cuidado que cresce com cada paciente"
            />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-warm-500">
              <p>
                A Clínica Santé foi concebida a partir de um propósito simples: tornar o cuidado
                com a saúde mais próximo, organizado e humano. Reunimos profissionais de
                diferentes especialidades para que cada paciente encontre, em um só lugar, o
                acompanhamento de que precisa.
              </p>
              <p>
                Ao longo do tempo, fomos ampliando nossa estrutura e nossa equipe sem perder de
                vista o que nos move desde o início: a escuta atenta e o compromisso com o
                bem-estar de quem confia em nós.
              </p>
              <p>
                Hoje, a Santé é sinônimo de atendimento cuidadoso, exames especializados e uma
                experiência pensada para reduzir a distância entre o paciente e o cuidado que ele
                merece.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1} className="order-1 lg:order-2">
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
        </Container>
      </section>

      <section className="bg-sante-sage-light/60 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Nosso propósito"
            title="Os pilares que guiam nosso atendimento"
            align="center"
            className="mx-auto"
          />
          <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <RevealItem key={p.title}>
                <DifferentialCard {...p} />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Diferenciais"
            title="Por que escolher a Santé?"
            align="center"
            className="mx-auto"
          />
          <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {differentials.map((d) => (
              <RevealItem key={d.title}>
                <DifferentialCard {...d} />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>
    </>
  );
}
