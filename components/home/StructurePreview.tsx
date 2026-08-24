import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { galleryImages } from "@/data/gallery";

export function StructurePreview() {
  const [big, ...rest] = galleryImages;

  return (
    <section className="bg-sante-deep py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <SectionReveal>
          <SectionHeading
            eyebrow="Estrutura"
            title="Um ambiente pensado para o seu conforto"
            description="Consultórios equipados, recepção acolhedora e salas de exame organizadas para tornar cada visita mais tranquila."
            className="[&_h2]:text-white [&_span]:text-sante-sage [&_p]:text-white/70"
          />
          <div className="mt-8">
            <Button
              href="/estrutura"
              variant="secondary"
              className="border-white/30 bg-transparent text-white hover:border-white/60 hover:bg-white/10"
            >
              Conheça nossa estrutura
            </Button>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1} className="grid grid-cols-2 gap-4">
          <Link
            href="/estrutura"
            className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl"
          >
            <Image
              src={big.src}
              alt={big.alt}
              fill
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-sante-deep/0 transition-colors duration-300 group-hover:bg-sante-deep/20" />
          </Link>
          {rest.slice(0, 2).map((img) => (
            <Link
              href="/estrutura"
              key={img.src}
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 1024px) 45vw, 260px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-sante-deep/0 transition-colors duration-300 group-hover:bg-sante-deep/20" />
            </Link>
          ))}
        </SectionReveal>
      </Container>
    </section>
  );
}
