// ==========================================================
// EQUIPE — adicione ou remova profissionais editando a lista
// Coloque as fotos em /public/images/equipe/
// ==========================================================
export type Professional = {
  slug: string;
  name: string;
  photo: string; // caminho em /public
  specialties: string[];
  bio: string;
  education: string[];
  instagram?: string;
  linkedin?: string;
};

export const team: Professional[] = [
  {
    slug: 'profissional-exemplo',
    name: 'Nome do Profissional',
    photo: '/images/equipe/placeholder.svg',
    specialties: ['Fisioterapia Ortopédica', 'Pilates Clínico'],
    bio: 'Mini currículo do profissional. Substitua este texto com a trajetória, experiência e áreas de atuação.',
    education: ['Graduação em Fisioterapia — Instituição', 'Especialização — Instituição'],
    instagram: '',
  },
];
