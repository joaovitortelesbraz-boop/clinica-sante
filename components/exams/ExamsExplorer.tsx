"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Ear,
  Waves,
  Brain,
  Volume2,
  Compass,
  ScanLine,
  MessageCircle,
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

export function ExamsExplorer({ exams }: { exams: Exam[] }) {
  const [activeSlug, setActiveSlug] = useState(exams[0].slug);
  const active = exams.find((e) => e.slug === activeSlug) ?? exams[0];
  const ActiveIcon = iconMap[active.icon];

  return (
    <div className="grid gap-4 lg:grid-cols-[360px_1fr] lg:gap-8">
      <ol className="relative flex flex-col">
        <span
          aria-hidden
          className="absolute left-[23px] top-3 bottom-3 w-px bg-warm-200 lg:block"
        />
        {exams.map((exam, i) => {
          const isActive = exam.slug === activeSlug;
          const Icon = iconMap[exam.icon];
          return (
            <li key={exam.slug} className="relative">
              <button
                type="button"
                onClick={() => setActiveSlug(exam.slug)}
                aria-current={isActive ? "true" : undefined}
                className="group relative z-10 flex w-full items-center gap-4 rounded-xl px-2.5 py-3 text-left transition-colors hover:bg-sante-sage-light/60"
              >
                <span
                  className={`relative flex size-[46px] shrink-0 items-center justify-center rounded-full border-2 font-display text-sm font-semibold transition-colors duration-300 ${
                    isActive
                      ? "border-sante-primary bg-sante-primary text-white"
                      : "border-warm-200 bg-white text-warm-500 group-hover:border-sante-sage"
                  }`}
                >
                  {isActive ? (
                    <Icon className="size-5" />
                  ) : (
                    String(i + 1).padStart(2, "0")
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="exam-active-ring"
                      className="absolute -inset-1.5 rounded-full border border-sante-primary/40"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                </span>
                <span
                  className={`text-sm font-medium transition-colors ${
                    isActive ? "text-sante-deep" : "text-warm-500 group-hover:text-sante-deep"
                  }`}
                >
                  {exam.name}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative min-h-[340px] overflow-hidden rounded-[1.75rem] border border-warm-200 bg-white p-8 sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="flex size-14 items-center justify-center rounded-2xl bg-sante-sage-light text-sante-primary">
              <ActiveIcon className="size-7" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-semibold text-sante-deep">
              {active.name}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-warm-500">{active.summary}</p>

            <div className="mt-6 grid gap-4 border-t border-warm-200 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-sante-primary">
                  Para que serve
                </p>
                <p className="mt-2 text-sm leading-relaxed text-warm-500">{active.purpose}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-sante-primary">
                  Preparação
                </p>
                <p className="mt-2 text-sm leading-relaxed text-warm-500">
                  {active.preparation}
                </p>
              </div>
            </div>

            <div className="mt-7">
              <Button
                variant="secondary"
                icon={<MessageCircle className="size-4" />}
                iconPosition="left"
                href={buildWhatsAppLink(`Olá! Gostaria de agendar o exame de ${active.name}.`)}
                external
              >
                Falar sobre este exame
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
