export type ExamIconKey =
  | "audiometria"
  | "impedanciometria"
  | "bera"
  | "emissoes"
  | "vestibular"
  | "endoscopia";

export interface Exam {
  slug: string;
  icon: ExamIconKey;
  name: string;
  summary: string;
  purpose: string;
  preparation: string;
}

export const exams: Exam[] = [
  {
    slug: "audiometria",
    icon: "audiometria",
    name: "Audiometria",
    summary:
      "Exame que mede a capacidade de audição em diferentes frequências e intensidades sonoras.",
    purpose:
      "Ajuda a identificar perdas auditivas e acompanhar a saúde do ouvido ao longo do tempo.",
    preparation:
      "Em geral não exige preparo especial. Recomenda-se evitar exposição a ruídos intensos nas horas anteriores ao exame.",
  },
  {
    slug: "impedanciometria",
    icon: "impedanciometria",
    name: "Impedanciometria",
    summary: "Avalia o funcionamento do ouvido médio e a mobilidade do tímpano.",
    purpose:
      "Auxilia na investigação de alterações como acúmulo de líquido, perfurações ou disfunções da tuba auditiva.",
    preparation: "Não requer preparo específico. É um exame rápido e indolor.",
  },
  {
    slug: "bera",
    icon: "bera",
    name: "BERA",
    summary:
      "Potencial evocado auditivo de tronco encefálico — avalia a via auditiva até o cérebro.",
    purpose:
      "Indicado principalmente para triagem auditiva neonatal e investigação mais aprofundada da audição.",
    preparation:
      "Pode ser necessário estado de sono natural ou sedação leve, conforme orientação da equipe antes do agendamento.",
  },
  {
    slug: "emissoes-otoacusticas",
    icon: "emissoes",
    name: "Emissões Otoacústicas",
    summary: "Mede a resposta das células do ouvido interno a estímulos sonoros.",
    purpose:
      "Muito utilizado em triagens auditivas, incluindo o teste da orelhinha em recém-nascidos.",
    preparation: "Exame rápido, indolor e sem necessidade de preparo prévio.",
  },
  {
    slug: "avaliacao-vestibular",
    icon: "vestibular",
    name: "Avaliação Vestibular",
    summary: "Investiga o sistema responsável pelo equilíbrio corporal.",
    purpose:
      "Indicada para pacientes com queixas de tontura, vertigem ou desequilíbrio recorrente.",
    preparation:
      "Pode incluir orientações específicas sobre uso de medicações e alimentação antes do exame — a equipe informa previamente.",
  },
  {
    slug: "endoscopia-digestiva-alta",
    icon: "endoscopia",
    name: "Endoscopia Digestiva Alta",
    summary:
      "Exame que permite visualizar o esôfago, estômago e parte inicial do intestino delgado.",
    purpose:
      "Auxilia no diagnóstico de refluxo, gastrites, úlceras e outras alterações do sistema digestivo.",
    preparation:
      "Geralmente requer jejum nas horas anteriores ao exame, conforme orientação médica individual.",
  },
];
