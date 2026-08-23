// Fonte única de dados de contato/config. Altere aqui — não duplique em componentes/páginas.
export const siteConfig = {
  name: "Clínica Santé",
  tagline: "Cuidado completo para cada fase da sua saúde.",
  url: "https://clinicasante-demo.com.br",

  // DEMONSTRATIVO — substituir pelo número real da clínica antes de uso oficial.
  // Formato E.164 sem "+" (usado no link wa.me).
  whatsappNumber: "5528999990000",
  phoneDisplay: "(28) 99999-0000",

  // DEMONSTRATIVO
  email: "contato@clinicasante.com.br",
  instagram: "@clinicasante",
  instagramUrl: "https://instagram.com/clinicasante",

  // Endereço fornecido como referência real pelo cliente.
  address: {
    street: "R. Isidoro Barbiere, 91 — Centro",
    city: "Cachoeiro de Itapemirim",
    state: "ES",
    zip: "29300-160",
    full: "R. Isidoro Barbiere, 91 — Centro, Cachoeiro de Itapemirim – ES, CEP 29300-160",
    mapsQuery: "R. Isidoro Barbiere, 91, Centro, Cachoeiro de Itapemirim - ES, 29300-160",
  },

  // DEMONSTRATIVO — confirmar horário real de funcionamento.
  hours: [
    { days: "Segunda a Sexta", time: "08h às 18h" },
    { days: "Sábado", time: "08h às 12h" },
    { days: "Domingo", time: "Fechado" },
  ],

  developer: {
    name: "TelesCode",
    handle: "@telescode.dev",
  },
} as const;

export function buildWhatsAppLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildMapsLink() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteConfig.address.mapsQuery
  )}`;
}

export function buildMapsEmbedSrc() {
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    siteConfig.address.mapsQuery
  )}&z=16&output=embed`;
}
