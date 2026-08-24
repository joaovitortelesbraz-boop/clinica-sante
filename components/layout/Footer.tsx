import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { navLinks } from "@/data/navigation";
import { siteConfig, buildWhatsAppLink } from "@/data/siteConfig";
import { InstagramIcon } from "@/components/ui/icons/InstagramIcon";

export function Footer() {
  return (
    <footer className="relative border-t border-warm-200 bg-white">
      <svg
        aria-hidden
        viewBox="0 0 600 24"
        preserveAspectRatio="none"
        className="absolute -top-px h-6 w-full text-sante-sage-light"
      >
        <path
          d="M0 12 C 75 0, 150 24, 225 12 S 375 0, 450 12 S 570 22, 600 10 V0 H0 Z"
          fill="currentColor"
        />
      </svg>

      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-lg font-semibold text-sante-deep">
            Clínica <span className="text-sante-primary">Santé</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-warm-500">
            Saúde, cuidado e confiança em um só lugar, em Cachoeiro de Itapemirim.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Clínica Santé"
              className="flex size-9 items-center justify-center rounded-full border border-warm-200 text-sante-deep transition-colors hover:border-sante-primary hover:bg-sante-sage-light"
            >
              <InstagramIcon className="size-4" />
            </a>
          </div>
        </div>

        <nav aria-label="Links do rodapé">
          <p className="text-sm font-semibold text-sante-deep">Navegação</p>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-warm-500 transition-colors hover:text-sante-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold text-sante-deep">Contato</p>
          <ul className="mt-4 space-y-3 text-sm text-warm-500">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sante-primary" />
              <span>{siteConfig.address.full}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-sante-primary" />
              <a href={buildWhatsAppLink()} className="hover:text-sante-primary">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-sante-primary" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-sante-primary">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-sante-deep">Horário</p>
          <ul className="mt-4 space-y-2.5 text-sm text-warm-500">
            {siteConfig.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-warm-700">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-warm-200">
        <Container className="flex flex-col gap-2 py-6 text-xs text-warm-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Site demonstrativo — conteúdo sujeito a alterações.</p>
          <p>
            Desenvolvido por{" "}
            <span className="font-medium text-sante-deep">{siteConfig.developer.name}</span>
          </p>
        </Container>
      </div>
    </footer>
  );
}
