"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles, Waves } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { heroImage } from "@/data/gallery";
import { buildWhatsAppLink } from "@/data/siteConfig";

const stats = [
  { value: "6+", label: "Especialidades" },
  { value: "6", label: "Tipos de exames" },
  { value: "100%", label: "Atendimento humanizado" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const blobY2 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { y: blobY }}
        className="absolute -left-40 -top-40 size-96 rounded-full bg-sante-sage-light blur-3xl"
      />
      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { y: blobY2 }}
        className="absolute -right-24 top-40 size-72 rounded-full bg-sante-sage/20 blur-3xl"
      />

      <svg
        aria-hidden
        viewBox="0 0 600 60"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-8 h-10 w-full text-sante-sage/25 sm:top-12"
      >
        <motion.path
          d="M0 30 C 60 5, 120 55, 180 30 S 300 5, 360 30 S 480 55, 540 30 S 600 15, 600 30"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </svg>

      <Container className="relative grid items-start gap-16 pb-20 pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-28 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-sante-sage-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sante-deep">
            <Sparkles className="size-3.5" />
            Cachoeiro de Itapemirim — ES
          </span>

          <h1 className="mt-7 text-balance font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-sante-deep sm:text-6xl lg:text-[4rem]">
            Cuidado completo
            <br />
            <span className="text-sante-primary">para cada fase</span> da sua saúde.
          </h1>

          <p className="mt-7 max-w-lg text-balance text-lg leading-relaxed text-warm-500">
            Especialidades médicas, exames e atendimento humanizado reunidos em um só lugar.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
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

          <div className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-warm-200 pt-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              >
                <p className="font-display text-3xl font-semibold text-sante-primary">
                  <CountUp value={stat.value} />
                </p>
                <p className="mt-1 text-xs leading-snug text-warm-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={reduceMotion ? undefined : { y: imageY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative mx-auto w-full max-w-md lg:mx-0 lg:ml-auto"
        >
          <div
            aria-hidden
            className="absolute -inset-6 -z-10 rounded-[3rem] border border-dashed border-sante-sage/40"
          />

          <motion.div
            className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl shadow-sante-deep/20"
            style={{ borderRadius: "62% 38% 34% 66% / 60% 35% 65% 40%" }}
            animate={
              reduceMotion
                ? undefined
                : {
                    borderRadius: [
                      "62% 38% 34% 66% / 60% 35% 65% 40%",
                      "38% 62% 63% 37% / 41% 62% 38% 59%",
                      "62% 38% 34% 66% / 60% 35% 65% 40%",
                    ],
                  }
            }
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="absolute -top-5 -right-3 hidden items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-sante-deep/10 ring-1 ring-warm-200 sm:flex"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-sante-primary/10 text-sante-primary">
              <Waves className="size-4" />
            </span>
            <span className="text-xs font-semibold text-sante-deep">Saúde auditiva</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.85 }}
            className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-5 shadow-xl shadow-sante-deep/10 ring-1 ring-warm-200 sm:block"
          >
            <p className="font-display text-lg font-semibold text-sante-deep">
              Atendimento multidisciplinar
            </p>
            <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-warm-500">
              Equipe integrada para acompanhar você em cada etapa.
            </p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
