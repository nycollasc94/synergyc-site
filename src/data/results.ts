// ==========================================================
// RESULTADOS (Antes e Depois)
// ⚠️ Adicione casos SOMENTE com Termo de Consentimento de Uso
// de Imagem assinado pelo paciente. Guarde o termo arquivado.
// Coloque as imagens em /public/images/resultados/
// ==========================================================
export type CaseResult = {
  id: string;
  title: string;
  category: string; // categoria da lesão
  duration: string; // tempo de tratamento
  description: string;
  beforeImage: string;
  afterImage: string;
  consentOnFile: boolean; // true somente com termo assinado
};

export const results: CaseResult[] = [
  // Exemplo (substitua por casos reais autorizados):
  // {
  //   id: 'caso-001',
  //   title: 'Reabilitação pós-reconstrução de LCA',
  //   category: 'Joelho',
  //   duration: '6 meses',
  //   description: 'Retorno completo ao futebol amador após protocolo de reabilitação com critérios objetivos.',
  //   beforeImage: '/images/resultados/caso-001-antes.jpg',
  //   afterImage: '/images/resultados/caso-001-depois.jpg',
  //   consentOnFile: true,
  // },
];
