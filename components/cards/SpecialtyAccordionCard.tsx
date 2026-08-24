"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Ear,
  Stethoscope,
  Brain,
  Volume2,
  MessagesSquare,
  HeartPulse,
  ChevronDown,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import type { Specialty, SpecialtyIconKey } from "@/data/specialties";
import { buildWhatsAppLink } from "@/data/siteConfig";

const iconMap: Record<SpecialtyIconKey, LucideIcon> = {
  otorrino: Ear,
  gastro: Stethoscope,
  psicologia: Brain,
  audicao: Volume2,
  fono: MessagesSquare,
  "clinica-medica": HeartPulse,
};

export function SpecialtyAccordionCard({
  specialty,
  offset = false,
}: {
  specialty: Specialty;
  offset?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const Icon = iconMap[specialty.icon];

  return (
    <motion.div
      layout="position"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden rounded-2xl border bg-white shadow-sm shadow-sante-deep/5 transition-colors duration-300 ${
        open ? "border-sante-primary/50" : "border-warm-200"
      } ${offset ? "sm:mt-8" : ""}`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex w-full items-start gap-4 p-6 text-left sm:p-7"
      >
        <motion.span
          animate={{ rotate: open ? 8 : 0, scale: open ? 1.05 : 1 }}
          transition={{ duration: 0.3 }}
          className={`flex size-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
            open
              ? "bg-sante-primary text-white"
              : "bg-sante-sage-light text-sante-primary group-hover:bg-sante-primary group-hover:text-white"
          }`}
        >
          <Icon className="size-6" aria-hidden />
        </motion.span>

        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-semibold text-sante-deep">
            {specialty.name}
          </span>
          <span className="mt-1.5 block text-sm leading-relaxed text-warm-500">
            {specialty.shortDescription}
          </span>
        </span>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full text-warm-500 group-hover:text-sante-primary"
        >
          <ChevronDown className="size-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="border-t border-warm-200 px-6 pb-7 pt-5 sm:px-7">
              <p className="text-sm leading-relaxed text-warm-500">
                {specialty.longDescription}
              </p>
              <Link
                href={buildWhatsAppLink(
                  `Olá! Gostaria de saber mais sobre ${specialty.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sante-primary"
              >
                <MessageCircle className="size-4" />
                Falar sobre esta especialidade
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
