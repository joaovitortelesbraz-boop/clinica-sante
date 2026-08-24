"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Ear,
  Stethoscope,
  Brain,
  Volume2,
  MessagesSquare,
  HeartPulse,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import type { Specialty, SpecialtyIconKey } from "@/data/specialties";

const iconMap: Record<SpecialtyIconKey, LucideIcon> = {
  otorrino: Ear,
  gastro: Stethoscope,
  psicologia: Brain,
  audicao: Volume2,
  fono: MessagesSquare,
  "clinica-medica": HeartPulse,
};

export function SpecialtyCard({
  specialty,
  long = false,
  ctaHref = "/contato",
  ctaLabel = "Saiba mais",
}: {
  specialty: Specialty;
  long?: boolean;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  const Icon = iconMap[specialty.icon];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col rounded-2xl border border-warm-200 bg-white p-7 shadow-sm shadow-sante-deep/5 transition-shadow duration-300 hover:shadow-lg hover:shadow-sante-deep/10"
    >
      <span className="flex size-12 items-center justify-center rounded-xl bg-sante-sage-light text-sante-primary transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:bg-sante-primary group-hover:text-white">
        <Icon className="size-6" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-lg font-semibold text-sante-deep">
        {specialty.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-warm-500">
        {long ? specialty.longDescription : specialty.shortDescription}
      </p>
      <Link
        href={ctaHref}
        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-sante-primary"
      >
        {ctaLabel}
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </motion.div>
  );
}
