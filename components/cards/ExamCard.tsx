"use client";

import { motion } from "framer-motion";
import {
  Ear,
  Waves,
  Brain,
  Volume2,
  Compass,
  ScanLine,
  type LucideIcon,
} from "lucide-react";
import type { Exam, ExamIconKey } from "@/data/exams";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/data/siteConfig";

const iconMap: Record<ExamIconKey, LucideIcon> = {
  audiometria: Ear,
  impedanciometria: Waves,
  bera: Brain,
  emissoes: Volume2,
  vestibular: Compass,
  endoscopia: ScanLine,
};

export function ExamCard({ exam, index }: { exam: Exam; index: number }) {
  const Icon = iconMap[exam.icon];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-warm-200 bg-white p-7"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-3 -top-6 font-display text-8xl font-semibold text-sante-sage-light transition-colors duration-300 group-hover:text-sante-sage-light/80"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <span className="relative flex size-11 items-center justify-center rounded-full border border-sante-sage/60 text-sante-primary">
        <Icon className="size-5" aria-hidden />
      </span>

      <h3 className="relative mt-5 font-display text-lg font-semibold text-sante-deep">
        {exam.name}
      </h3>
      <p className="relative mt-2 text-sm leading-relaxed text-warm-500">{exam.summary}</p>

      <div className="relative mt-4 space-y-2 border-t border-warm-200 pt-4 text-sm text-warm-500">
        <p>
          <span className="font-semibold text-warm-700">Para que serve: </span>
          {exam.purpose}
        </p>
        <p>
          <span className="font-semibold text-warm-700">Preparação: </span>
          {exam.preparation}
        </p>
      </div>

      <div className="relative mt-5">
        <Button
          variant="ghost"
          className="px-0 hover:bg-transparent hover:text-sante-primary"
          href={buildWhatsAppLink(`Olá! Gostaria de agendar o exame de ${exam.name}.`)}
          external
        >
          Falar sobre este exame
        </Button>
      </div>
    </motion.div>
  );
}
