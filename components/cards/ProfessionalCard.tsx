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
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-sante-deep shadow-sm shadow-sante-deep/10 transition-shadow duration-300 hover:shadow-xl hover:shadow-sante-deep/20"
    >
      <Link
        href={`/profissionais/${professional.slug}`}
        className="relative block aspect-[3/4] w-full overflow-hidden"
        aria-label={`Ver perfil de ${professional.name}`}
      >
        <Image
          src={professional.photo}
          alt={`Foto demonstrativa de ${professional.name}`}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 320px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sante-deep via-sante-deep/25 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sante-sage">
            {professional.specialty}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
            {professional.name}
          </h3>

          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                {professional.summary}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                Conhecer profissional
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
