// DEMONSTRATIVO — nomes, fotos e resumos fictícios. Substituir pela equipe real
// (com CRM/registros corretos) antes de qualquer uso oficial. Fotos: bancos de
// imagens gratuitos (Unsplash/Pexels), não são fotos da equipe real da clínica.
export interface Professional {
  slug: string;
  name: string;
  specialty: string;
  photo: string;
  summary: string;
  bio: string;
  areas: string[];
}

export const professionals: Professional[] = [
  {
    slug: "lucas-andrade",
    name: "Dr. Lucas Andrade",
    specialty: "Otorrinolaringologia",
    photo:
      "https://images.unsplash.com/photo-1758691463333-c79215e8bc3b?auto=format&fit=crop&w=800&q=80",
    summary: "Atendimento voltado à saúde de ouvido, nariz e garganta, com escuta atenta a cada caso.",
    bio: "Profissional demonstrativo dedicado ao diagnóstico e acompanhamento de condições otorrinolaringológicas, com foco em explicar cada etapa do tratamento de forma clara ao paciente.",
    areas: ["Sinusites e rinites", "Distúrbios da voz", "Avaliação de queixas auditivas", "Distúrbios do sono"],
  },
  {
    slug: "beatriz-lemos",
    name: "Dra. Beatriz Lemos",
    specialty: "Gastroenterologia",
    photo:
      "https://images.unsplash.com/photo-1758691462878-6edc3d3da1be?auto=format&fit=crop&w=800&q=80",
    summary: "Cuidado individualizado com a saúde digestiva, da investigação ao acompanhamento contínuo.",
    bio: "Profissional demonstrativa com atuação voltada à investigação de sintomas digestivos e acompanhamento preventivo, sempre priorizando o conforto e o entendimento do paciente sobre o próprio quadro.",
    areas: ["Refluxo e gastrite", "Acompanhamento preventivo", "Solicitação e avaliação de endoscopia", "Saúde intestinal"],
  },
  {
    slug: "camila-duarte",
    name: "Dra. Camila Duarte",
    specialty: "Psicologia",
    photo: "https://images.pexels.com/photos/7578806/pexels-photo-7578806.jpeg?auto=compress&cs=tinysrgb&w=800",
    summary: "Escuta acolhedora e acompanhamento psicológico no ritmo de cada pessoa.",
    bio: "Profissional demonstrativa com atendimento psicológico individualizado, em ambiente sigiloso e acolhedor, apoiando pacientes em diferentes fases da vida e contextos emocionais.",
    areas: ["Atendimento individual", "Ansiedade e bem-estar emocional", "Acompanhamento contínuo", "Escuta terapêutica"],
  },
  {
    slug: "rafael-nogueira",
    name: "Dr. Rafael Nogueira",
    specialty: "Clínica Médica",
    photo: "https://images.pexels.com/photos/4989179/pexels-photo-4989179.jpeg?auto=compress&cs=tinysrgb&w=800",
    summary: "Avaliação clínica geral com orientação e encaminhamento cuidadoso quando necessário.",
    bio: "Profissional demonstrativo focado no acompanhamento geral da saúde, atuando como porta de entrada para orientação, prevenção e encaminhamento às especialidades da clínica.",
    areas: ["Avaliação clínica geral", "Acompanhamento preventivo", "Orientação e encaminhamentos", "Saúde do adulto"],
  },
];
