import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { InstagramIcon } from "@/components/ui/icons/InstagramIcon";
import { siteConfig, buildWhatsAppLink } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Contato",
  description: `Entre em contato com a Clínica Santé pelo WhatsApp, telefone, e-mail ou formulário. ${siteConfig.address.full}.`,
};

const contactItems = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: siteConfig.phoneDisplay,
    href: buildWhatsAppLink("Olá! Gostaria de falar com a Clínica Santé."),
    external: true,
  },
  {
    icon: Phone,
    label: "Telefone",
    value: siteConfig.phoneDisplay,
    href: `tel:+${siteConfig.whatsappNumber}`,
  },
  {
    icon: Mail,
    label: "E-mail",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: siteConfig.instagram,
    href: siteConfig.instagramUrl,
    external: true,
  },
  {
    icon: MapPin,
    label: "Endereço",
    value: siteConfig.address.full,
  },
  {
    icon: Clock,
    label: "Horário",
    value: siteConfig.hours.map((h) => `${h.days}: ${h.time}`).join(" · "),
  },
];

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Vamos cuidar da sua saúde juntos"
        description="Escolha o canal mais conveniente ou preencha o formulário — nossa equipe responde o quanto antes."
      />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <SectionReveal className="space-y-3">
            {contactItems.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-2xl border border-warm-200 bg-white p-5"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sante-sage-light text-sante-primary">
                  <item.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-warm-500">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="mt-0.5 block text-sm font-medium text-sante-deep hover:text-sante-primary"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-medium text-sante-deep">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </SectionReveal>

          <SectionReveal delay={0.1} className="rounded-[2rem] border border-warm-200 bg-white p-7 sm:p-10">
            <h2 className="font-display text-2xl font-semibold text-sante-deep">
              Envie uma mensagem
            </h2>
            <p className="mt-2 text-sm text-warm-500">
              Preencha os campos abaixo e retornaremos o mais breve possível.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </SectionReveal>
        </Container>
      </section>
    </>
  );
}
