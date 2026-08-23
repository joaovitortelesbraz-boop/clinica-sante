export type SpecialtyIconKey =
  | "otorrino"
  | "gastro"
  | "psicologia"
  | "audicao"
  | "fono"
  | "clinica-medica";

export interface Specialty {
  slug: string;
  icon: SpecialtyIconKey;
  name: string;
  shortDescription: string;
  longDescription: string;
}

export const specialties: Specialty[] = [
  {
    slug: "otorrinolaringologia",
    icon: "otorrino",
    name: "Otorrinolaringologia",
    shortDescription:
      "Prevenção, diagnóstico e acompanhamento de condições relacionadas a ouvido, nariz e garganta.",
    longDescription:
      "Atendimento direcionado à prevenção, diagnóstico e acompanhamento de condições relacionadas a ouvido, nariz e garganta, incluindo sinusites, rinites, alterações de voz, distúrbios do sono e queixas auditivas. O acompanhamento é feito de forma individualizada, com apoio de exames complementares quando necessário.",
  },
  {
    slug: "gastroenterologia",
    icon: "gastro",
    name: "Gastroenterologia",
    shortDescription: "Cuidados relacionados à saúde do sistema digestivo.",
    longDescription:
      "Cuidados relacionados à saúde do sistema digestivo, com avaliação de sintomas como refluxo, dores abdominais, alterações intestinais e acompanhamento preventivo. A investigação pode ser complementada com exames como a endoscopia digestiva alta, sempre com orientação clara sobre cada etapa.",
  },
  {
    slug: "psicologia",
    icon: "psicologia",
    name: "Psicologia",
    shortDescription: "Acompanhamento psicológico com atendimento individualizado.",
    longDescription:
      "Acompanhamento psicológico com atendimento individualizado, em ambiente acolhedor e sigiloso. O cuidado é conduzido no ritmo de cada paciente, contribuindo para o bem-estar emocional e a qualidade de vida em diferentes fases e contextos.",
  },
  {
    slug: "saude-auditiva",
    icon: "audicao",
    name: "Saúde Auditiva",
    shortDescription: "Avaliações e acompanhamento relacionado à audição.",
    longDescription:
      "Avaliações completas da audição para todas as idades, com exames especializados e acompanhamento contínuo. A equipe orienta sobre prevenção, adaptação a aparelhos auditivos e cuidados no dia a dia para preservar a saúde auditiva.",
  },
  {
    slug: "fonoaudiologia",
    icon: "fono",
    name: "Fonoaudiologia",
    shortDescription: "Acompanhamento da comunicação, voz, fala e deglutição.",
    longDescription:
      "Acompanhamento de questões relacionadas à comunicação, voz, fala, linguagem e deglutição, com atendimento personalizado para crianças, adultos e idosos, em conjunto com as demais especialidades da clínica quando necessário.",
  },
  {
    slug: "clinica-medica",
    icon: "clinica-medica",
    name: "Clínica Médica",
    shortDescription: "Acompanhamento geral da saúde, do diagnóstico à prevenção.",
    longDescription:
      "Acompanhamento geral da saúde, com escuta atenta, avaliação clínica completa e encaminhamento para especialidades quando necessário. É a porta de entrada ideal para quem busca orientação e cuidado contínuo.",
  },
];
