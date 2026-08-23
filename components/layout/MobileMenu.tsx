"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, CalendarHeart } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { Button } from "@/components/ui/Button";

export function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        className="flex size-11 items-center justify-center rounded-full text-sante-deep transition-colors hover:bg-sante-sage-light active:scale-95"
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-0 z-40 bg-sante-deep/20 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Navegação mobile"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed inset-y-0 right-0 z-50 flex w-[82%] max-w-sm flex-col bg-sante-offwhite px-7 py-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-semibold text-sante-deep">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
                className="flex size-10 items-center justify-center rounded-full hover:bg-sante-sage-light active:scale-95"
              >
                <X className="size-5" />
              </button>
            </div>

            <motion.ul
              className="mt-8 flex flex-col gap-1"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <motion.li
                    key={link.href}
                    variants={{
                      hidden: { opacity: 0, x: 24 },
                      show: { opacity: 1, x: 0 },
                    }}
                  >
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                        active
                          ? "bg-sante-sage-light text-sante-deep"
                          : "text-warm-700 hover:bg-sante-sage-light hover:text-sante-deep"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>

            <div className="mt-auto pt-6">
              <Button href="/contato" icon={<CalendarHeart className="size-4" />} className="w-full">
                Agendar atendimento
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
