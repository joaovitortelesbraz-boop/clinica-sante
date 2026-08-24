"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Professional } from "@/data/professionals";
import { buildWhatsAppLink } from "@/data/siteConfig";

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function ProfessionalReveal({ professional }: { professional: Professional }) {
  return (
    <div className="mt-8 grid gap-12 lg:grid-cols-[380px_1fr]">
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.06 }}
        animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-xl shadow-sante-deep/10"
      >
        <Image
          src={professional.photo}
          alt={`Foto demonstrativa de ${professional.name}`}
          fill
          sizes="(max-width: 1024px) 90vw, 380px"
          className="object-cover"
          priority
        />
      </motion.div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } } }}
      >
        <motion.span
          variants={item}
          className="text-xs font-semibold uppercase tracking-wider text-sante-primary"
        >
          {professional.specialty}
        </motion.span>
        <motion.h1
          variants={item}
          className="mt-2 font-display text-3xl font-semibold text-sante-deep sm:text-4xl"
        >
          {professional.name}
        </motion.h1>
        <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-warm-500">
          {professional.bio}
        </motion.p>

        <motion.div variants={item} className="mt-8">
          <p className="text-sm font-semibold text-sante-deep">Áreas de atendimento</p>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {professional.areas.map((area) => (
              <li key={area} className="flex items-center gap-2 text-sm text-warm-500">
                <CheckCircle2 className="size-4 shrink-0 text-sante-primary" />
                {area}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={item} className="mt-9">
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
        </motion.div>
      </motion.div>
    </div>
  );
}
