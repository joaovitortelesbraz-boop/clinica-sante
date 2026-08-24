"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { CalendarHeart } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

function LogoMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="size-7 shrink-0 text-sante-primary transition-transform duration-300 group-hover:scale-105"
      aria-hidden
    >
      <circle cx="16" cy="16" r="15" style={{ fill: "var(--color-sante-sage-light)" }} />
      <path
        d="M5 17c2.5 0 2.5-6 5-6s2.5 9 5 9 2.5-12 5-12 2.5 9 5 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/85 backdrop-blur-md shadow-[0_1px_0_0_rgba(31,74,56,0.08)]"
          : "bg-sante-offwhite"
      )}
    >
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="group flex items-center gap-2.5">
          <LogoMark />
          <span className="font-display text-xl font-semibold tracking-tight text-sante-deep">
            Clínica <span className="text-sante-primary">Santé</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className="group relative px-3 py-2 text-sm font-medium text-warm-700 transition-colors hover:text-sante-deep"
              >
                {link.label}
                {active ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-sante-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : (
                  <span className="absolute inset-x-3 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-sante-sage transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button
            href="/contato"
            icon={<CalendarHeart className="size-4" />}
            className="text-[13px] px-5 py-2.5"
          >
            Agendar atendimento
          </Button>
        </div>

        <MobileMenu pathname={pathname} />
      </Container>
    </header>
  );
}
