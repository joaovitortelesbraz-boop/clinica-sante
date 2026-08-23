// DEMONSTRATIVO — imagens de banco de imagens representando um ambiente clínico
// premium. Substituir por fotos reais da estrutura da Clínica Santé quando disponíveis.
export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export const heroImage = {
  src: "https://images.unsplash.com/photo-1758691461957-474a7686e388?auto=format&fit=crop&w=1600&q=80",
  alt: "Médico e paciente conversando durante consulta em consultório moderno",
};

export const aboutImage = {
  src: "https://images.unsplash.com/photo-1758691462858-f1286e5daf40?auto=format&fit=crop&w=1400&q=80",
  alt: "Médica atenciosa conversando com paciente, demonstrando cuidado humanizado",
};

export const galleryImages: GalleryImage[] = [
  {
    src: "https://images.pexels.com/photos/33812025/pexels-photo-33812025.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Recepção moderna de clínica com acabamento em madeira e iluminação aconchegante",
    caption: "Recepção",
  },
  {
    src: "https://images.pexels.com/photos/35645517/pexels-photo-35645517.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Consultório equipado com instrumentos organizados em ambiente clean",
    caption: "Consultórios equipados",
  },
  {
    src: "https://images.pexels.com/photos/8459996/pexels-photo-8459996.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Sala de espera clara e confortável com poltronas modernas",
    caption: "Sala de espera",
  },
  {
    src: "https://images.unsplash.com/photo-1758691462878-6edc3d3da1be?auto=format&fit=crop&w=1400&q=80",
    alt: "Profissional de saúde atendendo paciente com atenção",
    caption: "Atendimento humanizado",
  },
];
