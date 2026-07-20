// Depoimentos internos (cadastrados manualmente).
// A integração com Google Reviews está preparada em src/lib/googleReviews.ts
export type Testimonial = { name: string; text: string; rating: number; service?: string };

export const testimonials: Testimonial[] = [
  { name: 'Paciente Synergyc', text: 'Atendimento excelente, avaliação super detalhada e evolução visível a cada sessão. Recomendo muito!', rating: 5, service: 'Fisioterapia Ortopédica' },
  { name: 'Paciente Synergyc', text: 'Cheguei com dor na coluna há meses e hoje vivo sem limitações. Equipe atenciosa e estrutura impecável.', rating: 5, service: 'Dor na Coluna' },
  { name: 'Paciente Synergyc', text: 'O Pilates Clínico mudou minha rotina. Turmas pequenas e acompanhamento de verdade.', rating: 5, service: 'Pilates Clínico' },
];
