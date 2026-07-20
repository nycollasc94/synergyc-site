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
  { src: '/images/clinica/placeholder-1.svg', alt: 'Recepção da clínica Synergyc', area: 'Recepção' },
  { src: '/images/clinica/placeholder-2.svg', alt: 'Sala de Pilates da Synergyc', area: 'Sala de Pilates' },
  { src: '/images/clinica/placeholder-3.svg', alt: 'Consultório de fisioterapia', area: 'Consultórios' },
];
