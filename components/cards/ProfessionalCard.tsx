"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Professional } from "@/data/professionals";

export function ProfessionalCard({ professional }: { professional: Professional }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-warm-200 bg-white shadow-sm shadow-sante-deep/5 transition-shadow duration-300 hover:shadow-lg hover:shadow-sante-deep/10"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-sante-sage-light">
        <Image
          src={professional.photo}
          alt={`Foto demonstrativa de ${professional.name}`}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 320px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-sante-deep/40 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-sante-deep">
          {professional.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-sante-primary">{professional.specialty}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-warm-500">
          {professional.summary}
        </p>
        <Link
          href={`/profissionais/${professional.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sante-deep"
        >
          Conhecer profissional
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}
