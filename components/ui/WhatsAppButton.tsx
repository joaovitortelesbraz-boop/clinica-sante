"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/data/siteConfig";

export function WhatsAppButton() {
  return (
    <motion.a
      href={buildWhatsAppLink(
        "Olá! Gostaria de saber mais sobre consultas e exames na Clínica Santé."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Clínica Santé pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-4 text-white shadow-lg shadow-black/15 sm:bottom-7 sm:right-7"
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
    >
      <MessageCircle className="size-6" fill="currentColor" strokeWidth={0} aria-hidden />
      <span className="hidden pr-1 text-sm font-semibold sm:inline">Fale conosco</span>
    </motion.a>
  );
}
