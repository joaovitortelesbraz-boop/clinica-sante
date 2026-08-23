import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { professionals } from "@/data/professionals";
import { buildWhatsAppLink } from "@/data/siteConfig";

export function generateStaticParams() {
  return professionals.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const professional = professionals.find((p) => p.slug === slug);
  if (!professional) return {};
  return {
    title: professional.name,
    description: `${professional.name} — ${professional.specialty} na Clínica Santé. ${professional.summary}`,
  };
}

export default async function ProfessionalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const professional = professionals.find((p) => p.slug === slug);
  if (!professional) notFound();

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <Link
          href="/profissionais"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sante-deep hover:text-sante-primary"
        >
          <ArrowLeft className="size-4" />
          Voltar para profissionais
        </Link>

        <SectionReveal className="mt-8 grid gap-12 lg:grid-cols-[380px_1fr]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-xl shadow-sante-deep/10">
            <Image
              src={professional.photo}
              alt={`Foto demonstrativa de ${professional.name}`}
              fill
              sizes="(max-width: 1024px) 90vw, 380px"
              className="object-cover"
              priority
            />
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-sante-primary">
              {professional.specialty}
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-sante-deep sm:text-4xl">
              {professional.name}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-warm-500">
              {professional.bio}
            </p>

            <div className="mt-8">
              <p className="text-sm font-semibold text-sante-deep">Áreas de atendimento</p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {professional.areas.map((area) => (
                  <li key={area} className="flex items-center gap-2 text-sm text-warm-500">
                    <CheckCircle2 className="size-4 shrink-0 text-sante-primary" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9">
              <Button
                href={buildWhatsAppLink(
                  `Olá! Gostaria de agendar uma consulta com ${professional.name} (${professional.specialty}).`
                )}
                external
                icon={<MessageCircle className="size-4" />}
                iconPosition="left"
              >
                Agendar com {professional.name.split(" ").slice(-1)[0]}
              </Button>
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
