// ==========================================================
// FOTOS DA ESTRUTURA — substitua os placeholders por fotos
// reais da clínica em /public/images/clinica/
// ==========================================================
export type StructurePhoto = { src: string; alt: string; area: string };

export const structureAreas = [
  { title: 'Recepção', description: 'Ambiente acolhedor e organizado para recebê-lo com conforto desde o primeiro momento.' },
  { title: 'Consultórios', description: 'Salas privativas para avaliação e atendimentos individualizados.' },
  { title: 'Sala de Pilates', description: 'Aparelhos completos e ambiente amplo para turmas reduzidas.' },
  { title: 'Equipamentos', description: 'Tecnologia e equipamentos modernos aplicados à reabilitação.' },
  { title: 'Conforto', description: 'Climatização e ambientes pensados para o bem-estar do paciente.' },
  { title: 'Acessibilidade', description: 'Estrutura acessível para todos os pacientes.' },
];

export const structurePhotos: StructurePhoto[] = [
  { src: '/images/clinica/pilates.jpg', alt: 'Estúdio de Pilates com aparelhos MetaLife na Synergyc', area: 'Sala de Pilates' },
  { src: '/images/clinica/atendimento.jpg', alt: 'Sala de atendimento e maca de fisioterapia na Synergyc', area: 'Sala de Atendimento' },
  { src: '/images/clinica/consultorio.jpg', alt: 'Consultório de fisioterapia da Synergyc', area: 'Consultório' },
  { src: '/images/clinica/home.jpg', alt: 'Ambiente de Pilates e reabilitação da Synergyc', area: 'Estúdio' },
];
