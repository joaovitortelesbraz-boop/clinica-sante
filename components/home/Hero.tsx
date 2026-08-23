"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { heroImage } from "@/data/gallery";
import { buildWhatsAppLink } from "@/data/siteConfig";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -left-40 -top-40 size-96 rounded-full bg-sante-sage-light blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-24 top-40 size-72 rounded-full bg-sante-sage/20 blur-3xl"
      />

      <Container className="relative grid items-center gap-14 pb-20 pt-14 lg:grid-cols-2 lg:pb-28 lg:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-sante-sage-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sante-deep">
            <Sparkles className="size-3.5" />
            Cachoeiro de Itapemirim — ES
          </span>

          <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.1] text-sante-deep sm:text-5xl lg:text-[3.4rem]">
            Cuidado completo para cada fase da sua saúde.
          </h1>

          <p className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-warm-500">
            Especialidades médicas, exames e atendimento humanizado reunidos em um só lugar.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/especialidades" icon={<ArrowRight className="size-4" />}>
              Conheça nossas especialidades
            </Button>
            <Button
              href={buildWhatsAppLink("Olá! Gostaria de falar com a Clínica Santé.")}
              external
              variant="secondary"
              icon={<MessageCircle className="size-4" />}
              iconPosition="left"
            >
              Entrar em contato
            </Button>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-warm-200 pt-8">
            {[
              { value: "6+", label: "Especialidades" },
              { value: "6", label: "Tipos de exames" },
              { value: "100%", label: "Atendimento humanizado" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-semibold text-sante-primary">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-warm-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-2xl shadow-sante-deep/20 sm:rounded-[2.5rem] lg:ml-auto">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-5 shadow-xl shadow-sante-deep/10 ring-1 ring-warm-200 sm:block">
            <p className="font-display text-lg font-semibold text-sante-deep">
              Atendimento multidisciplinar
            </p>
            <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-warm-500">
              Equipe integrada para acompanhar você em cada etapa.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
