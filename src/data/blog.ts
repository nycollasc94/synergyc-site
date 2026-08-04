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
    slug: 'dor-nao-e-igual-a-lesao-o-que-a-ciencia-mostra',
    title: 'Dor não é o mesmo que lesão: o que a ciência da dor mostra',
    excerpt: 'Sentir dor nem sempre significa que algo está danificado no seu corpo. Entenda como a dor realmente funciona — e por que essa informação já é parte do tratamento.',
    category: 'Dor',
    date: '2026-07-28',
    readingTime: '6 min',
    content: [
      'Por muito tempo acreditou-se que dor era um medidor direto de dano: quanto mais dói, pior estaria a lesão. A ciência das últimas décadas mostrou que a realidade é mais sofisticada — e, para o paciente, muito mais esperançosa.',
      'A dor é produzida pelo sistema nervoso como um mecanismo de proteção. Ela leva em conta o que acontece nos tecidos, mas também o contexto, as emoções, o sono, o estresse e as experiências anteriores. Por isso é possível ter dor intensa sem lesão relevante — e, ao contrário, ter uma lesão sem sentir dor, como acontece com atletas no meio de uma partida.',
      'Isso não significa que a dor "está na sua cabeça" ou que é imaginação. A dor é sempre real. O que a ciência mostra é que ela é uma resposta do sistema de proteção do corpo, e não uma leitura fiel do estado dos tecidos.',
      'Essa compreensão muda o tratamento. Quando a pessoa entende que dor não é sinônimo de dano, o medo diminui, o movimento volta a ser seguro e a recuperação acelera. A esse processo damos o nome de educação em dor — hoje considerada uma das intervenções com melhor suporte científico para dores persistentes.',
      'Na Synergyc, a educação em dor caminha junto com o tratamento físico. Explicamos o que está acontecendo, desfazemos mitos e construímos, com você, um plano ativo de recuperação — porque entender a própria dor já é o primeiro passo para vencê-la.',
    ],
  },
  {
    slug: 'exames-de-imagem-achados-normais-que-assustam',
    title: 'Alterações em exames de imagem: por que nem tudo o que aparece é a causa da dor',
    excerpt: 'Hérnia, protrusão, desgaste, bico de papagaio: muitos desses achados também aparecem em pessoas sem nenhuma dor. Entenda como interpretar seu exame com tranquilidade.',
    category: 'Coluna',
    date: '2026-07-20',
    readingTime: '5 min',
    content: [
      'Receber um laudo de ressonância cheio de termos técnicos — "protrusão discal", "degeneração", "desgaste" — costuma assustar. Mas há um dado importante que raramente é explicado: muitos desses achados também aparecem em pessoas que não sentem dor nenhuma.',
      'Estudos que fizeram ressonância em pessoas sem qualquer sintoma encontraram desgaste discal, protrusões e outras alterações em boa parte delas — e a frequência aumenta naturalmente com a idade, assim como cabelos brancos ou rugas. São, em muitos casos, sinais normais da passagem do tempo, e não necessariamente a origem da dor.',
      'Isso quer dizer que o exame é inútil? Não. A imagem é uma ferramenta valiosa quando interpretada junto com a sua história e o exame físico. O erro é tratar o laudo isoladamente, como se cada palavra assustadora explicasse tudo o que você sente.',
      'Quando o paciente acredita que tem uma "coluna destruída", ele passa a evitar movimentos, tensiona a musculatura e entra num ciclo de medo que alimenta a própria dor. Entender que aquele achado pode ser comum e não perigoso ajuda a quebrar esse ciclo.',
      'Na Synergyc, avaliamos você por inteiro — história, movimento, força e função — e usamos o exame como um dos dados, nunca como uma sentença. O objetivo é devolver a você a confiança para se mover, com base em evidência e não em medo.',
    ],
  },
  {
    slug: 'movimento-e-remedio-por-que-repouso-prolongado-atrapalha',
    title: 'Movimento é remédio: por que o repouso prolongado atrapalha a recuperação',
    excerpt: 'O antigo conselho de "ficar de repouso até passar" foi superado pela ciência. Entenda por que o movimento adequado é um dos tratamentos mais poderosos para a dor.',
    category: 'Exercícios',
    date: '2026-07-12',
    readingTime: '5 min',
    content: [
      'Durante muito tempo, a receita para dor era simples: repouso. Hoje sabemos que o repouso prolongado, na maioria dos casos, faz o oposto do que se esperava — enfraquece músculos, reduz a mobilidade e aumenta a sensibilidade à dor.',
      'O corpo é feito para se mover. Músculos, tendões, ossos e articulações respondem à carga: eles se fortalecem quando estimulados de forma progressiva e adequada. Ficar parado por medo transmite ao sistema nervoso a mensagem de que aquela região é frágil e perigosa — e isso tende a manter a dor por mais tempo.',
      'As principais diretrizes internacionais para dor lombar, tendinopatias e osteoartrite têm hoje um ponto em comum: o exercício terapêutico é a intervenção central. Não se trata de "malhar apesar da dor", e sim de dosar o movimento certo, na intensidade certa, no momento certo.',
      'É aqui que entra o trabalho do fisioterapeuta. A avaliação define seu ponto de partida seguro, e a progressão é ajustada conforme sua resposta. O movimento deixa de ser uma ameaça e passa a ser o próprio remédio.',
      'Na Synergyc, construímos programas individualizados que respeitam seus limites e ampliam sua capacidade gradualmente — para que você volte a confiar no seu corpo e nas suas atividades.',
    ],
  },
  {
    slug: 'dor-cronica-como-o-sistema-nervoso-aprende-a-dor',
    title: 'Dor crônica: como o sistema nervoso aprende a dor — e como reverter isso',
    excerpt: 'Dor que persiste por meses não significa que a lesão nunca cicatrizou. Entenda o conceito de sensibilização e por que a recuperação é possível.',
    category: 'Ciência',
    date: '2026-07-04',
    readingTime: '6 min',
    content: [
      'Uma dúvida comum de quem convive com dor há muitos meses é: "se um corte cicatriza em semanas, por que ainda dói?" A resposta está em como o sistema nervoso funciona.',
      'Quando a dor persiste, o sistema nervoso pode se tornar mais sensível — um fenômeno chamado sensibilização. É como um alarme regulado para disparar com estímulos cada vez menores. O problema deixa de estar apenas no tecido e passa a estar também no sistema que processa a dor.',
      'Isso tem uma implicação libertadora: se o sistema nervoso pôde aprender a ser mais sensível, ele também pode ser retreinado no caminho contrário. Dor crônica não é uma sentença permanente nem sinal de dano contínuo.',
      'O tratamento moderno da dor persistente é multidimensional: combina educação em dor, exercício gradual, sono, manejo do estresse e retomada progressiva das atividades que você gosta. Essa abordagem, chamada biopsicossocial, é a recomendada pelas diretrizes atuais justamente porque trata a pessoa, e não apenas uma imagem de exame.',
      'Na Synergyc, tratamos a dor crônica com esse olhar completo e com metas reais. O foco não é apenas reduzir a dor no momento, mas devolver a você função, autonomia e confiança para viver plenamente.',
    ],
  },
  {
    slug: 'como-trabalhamos-fisioterapia-baseada-em-evidencias',
    title: 'Como trabalhamos: fisioterapia baseada em evidências, na prática',
    excerpt: 'Você já ouviu "tratamento baseado em evidências", mas o que isso significa no dia a dia da clínica? Mostramos como a ciência guia cada etapa do seu cuidado.',
    category: 'Fisioterapia',
    date: '2026-06-26',
    readingTime: '5 min',
    content: [
      'A expressão "baseado em evidências" virou quase um selo de marketing. Na prática, ela tem um significado concreto e sério — e é assim que trabalhamos na Synergyc.',
      'Fisioterapia baseada em evidências é a integração de três coisas: a melhor pesquisa científica disponível, a experiência clínica do profissional e os valores, objetivos e preferências de cada paciente. Nenhuma delas sozinha basta. Ciência sem escuta vira protocolo frio; experiência sem ciência vira "sempre fiz assim".',
      'Na prática, isso começa por uma avaliação funcional detalhada: entendemos sua história, testamos força, mobilidade e movimento, e definimos metas mensuráveis. A partir daí, escolhemos as condutas com melhor suporte científico para o seu caso — e acompanhamos os resultados ao longo do tratamento com reavaliações periódicas.',
      'Significa também abandonar práticas que a ciência já mostrou serem pouco eficazes ou que apenas geram dependência. Priorizamos estratégias ativas, que devolvem a você o controle: exercício terapêutico, educação em dor e terapia manual como complemento, não como muleta.',
      'O resultado é um tratamento transparente, em que você entende o porquê de cada etapa, acompanha sua própria evolução e ganha ferramentas para se manter bem depois da alta. Cuidar com ciência é, no fim, cuidar com respeito.',
    ],
  },
  {
    slug: 'dor-lombar-o-que-a-ciencia-recomenda',
    title: 'Dor lombar: o que a ciência realmente recomenda',
    excerpt: 'Repouso absoluto, cinta ou exercício? Entenda o que as principais diretrizes internacionais dizem sobre o tratamento da dor lombar.',
    category: 'Coluna',
    date: '2026-06-18',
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
    date: '2026-06-10',
    readingTime: '4 min',
    content: [
      'O Pilates Clínico é a aplicação do método Pilates dentro de um contexto terapêutico, conduzido por fisioterapeutas e integrado ao processo de reabilitação.',
      'A principal diferença está na prescrição: cada exercício é escolhido com base na avaliação funcional do paciente, respeitando limitações, fases de recuperação e objetivos terapêuticos.',
      'É indicado para dores na coluna, alterações posturais, pós-reabilitação de lesões e para quem busca condicionamento com segurança e supervisão próxima.',
      'Mais do que fortalecer o core, o Pilates Clínico ajuda a reconstruir a confiança no movimento — um objetivo central do tratamento moderno da dor.',
    ],
  },
  {
    slug: 'tendinite-repouso-nao-e-o-tratamento',
    title: 'Tendinite: por que repouso não é o tratamento',
    excerpt: 'O tratamento moderno das tendinopatias usa carga progressiva — e a ciência explica o motivo.',
    category: 'Ciência',
    date: '2026-06-02',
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
  c.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-');
