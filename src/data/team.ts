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
    slug: 'nycollas-cavalcanti',
    name: 'Nycollas Cavalcanti',
    photo: '/images/equipe/nycollas.jpg',
    specialties: ['Coluna Vertebral', 'Ortopedia e Traumatologia', 'Terapia Manual', 'Dry Needling', 'Pilates Clínico'],
    bio: 'Fisioterapeuta com ênfase em terapia manual e tratamento da dor. Une técnicas internacionais e reabilitação baseada em evidências para tratar disfunções da coluna e do sistema musculoesquelético.',
    education: [
      'Graduação em Fisioterapia',
      'Pós-graduação em Afecções da Coluna Vertebral',
      'Pós-graduação em Ortopedia e Traumatologia',
      'Pós-graduação em Dor',
      'Formação Internacional no Conceito Mulligan',
      'Formação em Neurodinâmica (Mobilização Neural)',
      'Formação em Dry Needling',
      'Formação em Pilates Clínico',
    ],
  },
  {
    slug: 'jullie-lima',
    name: 'Jullie Lima',
    photo: '/images/equipe/jullie.jpg',
    specialties: ['Neurofuncional', 'Pilates Clínico', 'Liberação Miofascial'],
    bio: 'Fisioterapeuta com atuação em reabilitação neurofuncional e no cuidado do movimento. Combina Pilates Clínico e liberação miofascial para promover recuperação funcional e qualidade de vida.',
    education: [
      'Graduação em Fisioterapia',
      'Pós-graduação em Neurofuncional',
      'Formação em Pilates Clínico',
      'Formação em Liberação Miofascial (Trilhos Anatômicos)',
    ],
  },
];
