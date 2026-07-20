// ==========================================================
// BLOG — adicione artigos aqui. URLs amigáveis geradas por slug.
// ==========================================================
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readingTime: string;
  content: string[]; // parágrafos
};

export const categories = ['Dor', 'Coluna', 'Joelho', 'Ombro', 'Exercícios', 'Saúde', 'Qualidade de Vida', 'Pilates', 'Ciência', 'Fisioterapia'];

export const posts: Post[] = [
  {
    slug: 'dor-lombar-o-que-a-ciencia-recomenda',
    title: 'Dor lombar: o que a ciência realmente recomenda',
    excerpt: 'Repouso absoluto, cinta ou exercício? Entenda o que as principais diretrizes internacionais dizem sobre o tratamento da dor lombar.',
    category: 'Coluna',
    date: '2026-07-01',
    readingTime: '5 min',
    content: [
      'A dor lombar é a principal causa de anos vividos com incapacidade no mundo. Apesar disso, ainda é cercada de mitos — e o mais comum deles é o repouso absoluto.',
      'As principais diretrizes internacionais são claras: manter-se ativo, dentro dos limites de dor tolerável, acelera a recuperação. O exercício terapêutico é a intervenção com maior suporte científico para dor lombar crônica.',
      'Na Synergyc, o tratamento da dor lombar combina educação em dor, terapia manual para alívio e um programa progressivo de exercícios individualizado a partir da sua avaliação funcional.',
      'Se você convive com dor lombar há semanas ou meses, agende uma avaliação. Quanto antes o tratamento adequado começa, melhores os resultados.',
    ],
  },
  {
    slug: 'pilates-clinico-diferencas-e-beneficios',
    title: 'Pilates Clínico: o que é e por que é diferente',
    excerpt: 'Nem todo Pilates é igual. Saiba o que muda quando o método é aplicado por fisioterapeutas com prescrição individualizada.',
    category: 'Pilates',
    date: '2026-06-15',
    readingTime: '4 min',
    content: [
      'O Pilates Clínico é a aplicação do método Pilates dentro de um contexto terapêutico, conduzido por fisioterapeutas e integrado ao processo de reabilitação.',
      'A principal diferença está na prescrição: cada exercício é escolhido com base na avaliação funcional do paciente, respeitando limitações, fases de recuperação e objetivos terapêuticos.',
      'É indicado para dores na coluna, alterações posturais, pós-reabilitação de lesões e para quem busca condicionamento com segurança e supervisão próxima.',
    ],
  },
  {
    slug: 'tendinite-repouso-nao-e-o-tratamento',
    title: 'Tendinite: por que repouso não é o tratamento',
    excerpt: 'O tratamento moderno das tendinopatias usa carga progressiva — e a ciência explica o motivo.',
    category: 'Ciência',
    date: '2026-05-20',
    readingTime: '4 min',
    content: [
      'Quem tem tendinite costuma ouvir um conselho: "descansa que melhora". O problema é que o repouso absoluto enfraquece o tendão e perpetua o ciclo de dor.',
      'Os tendões respondem a carga. O tratamento com melhor evidência científica atual é o exercício com carga progressiva e controlada, que estimula a remodelação do tecido.',
      'Na Synergyc, montamos protocolos individualizados de fortalecimento com monitoramento de dor e função, do primeiro exercício ao retorno completo às suas atividades.',
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const slugifyCategory = (c: string) =>
  c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-');
