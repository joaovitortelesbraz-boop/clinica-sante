import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { professionals } from "@/data/professionals";
import { ProfessionalReveal } from "@/components/professionals/ProfessionalReveal";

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

        <ProfessionalReveal professional={professional} />
      </Container>
    </section>
  );
}
