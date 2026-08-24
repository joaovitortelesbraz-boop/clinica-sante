"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const BARS = 9;

/**
 * Thin "waveform pulse" that sweeps across the screen on route change —
 * a nod to the clinic's audiology work (frequência/audição) instead of a
 * generic spinner or flash. Transform/opacity only, so it stays cheap.
 */
export function RouteWaveOverlay() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return null;

  return (
    <AnimatePresence>
      <motion.div
        key={pathname}
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-1/2 z-[70] flex -translate-y-1/2 items-center justify-center gap-[3px] blur-[0.5px] sm:gap-1"
      >
        {Array.from({ length: BARS }).map((_, i) => {
          const mid = (BARS - 1) / 2;
          const dist = Math.abs(i - mid);
          const height = 56 - dist * 7;
          return (
            <motion.span
              key={i}
              className="w-[3px] rounded-full bg-gradient-to-b from-sante-primary via-sante-sage to-sante-primary-dark sm:w-1"
              style={{ height, transformOrigin: "center" }}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: [0, 1, 0], opacity: [0, 0.55, 0] }}
              transition={{
                duration: 0.5,
                ease: [0.65, 0, 0.35, 1],
                delay: dist * 0.025,
              }}
            />
          );
        })}
      </motion.div>
    </AnimatePresence>
  );
}
