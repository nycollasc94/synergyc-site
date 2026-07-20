export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  indications: string[];
  faq: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: 'fisioterapia-ortopedica',
    title: 'Fisioterapia Ortopédica',
    shortDescription: 'Tratamento de lesões musculares, articulares e ósseas com protocolos baseados em evidências.',
    description: 'A Fisioterapia Ortopédica é voltada para a prevenção e o tratamento de disfunções musculoesqueléticas — lesões musculares, articulares, ligamentares e ósseas. Na Synergyc, cada paciente passa por uma avaliação funcional completa que orienta um plano de tratamento individualizado, com metas claras e evolução monitorada a cada sessão.',
    benefits: ['Redução da dor e da inflamação', 'Recuperação da força e da mobilidade', 'Retorno seguro às atividades diárias e esportivas', 'Prevenção de novas lesões', 'Evolução acompanhada com reavaliações periódicas'],
    indications: ['Entorses e distensões', 'Lesões ligamentares e meniscais', 'Tendinites e bursites', 'Fraturas em fase de recuperação', 'Dores articulares crônicas'],
    faq: [
      { question: 'Quantas sessões são necessárias?', answer: 'Depende da avaliação inicial. Após a primeira consulta, montamos um plano com previsão de sessões, metas e reavaliações periódicas.' },
      { question: 'Preciso de encaminhamento médico?', answer: 'Não é obrigatório. Você pode agendar sua avaliação diretamente conosco. Se houver exames ou relatórios médicos, traga-os para enriquecer a avaliação.' },
      { question: 'O tratamento dói?', answer: 'As técnicas são aplicadas respeitando o limite de cada paciente. O objetivo é reduzir a dor, nunca intensificá-la sem propósito terapêutico.' },
    ],
  },
  {
    slug: 'reabilitacao-pos-operatoria',
    title: 'Reabilitação Pós-operatória',
    shortDescription: 'Recuperação segura e progressiva após cirurgias ortopédicas, do pós-imediato à alta.',
    description: 'A reabilitação pós-operatória é decisiva para o sucesso de qualquer cirurgia ortopédica. Trabalhamos em sintonia com o médico responsável, respeitando os protocolos de cada técnica cirúrgica e as fases de cicatrização, para devolver função, força e confiança no menor tempo seguro possível.',
    benefits: ['Recuperação mais rápida e segura', 'Redução de dor e edema pós-cirúrgico', 'Prevenção de aderências e rigidez', 'Retorno progressivo às atividades', 'Comunicação com a equipe médica'],
    indications: ['Reconstrução de LCA e outras cirurgias do joelho', 'Artroplastias de quadril e joelho', 'Cirurgias do ombro (manguito rotador, luxações)', 'Cirurgias da coluna', 'Osteossínteses após fraturas'],
    faq: [
      { question: 'Quando devo começar a fisioterapia após a cirurgia?', answer: 'Na maioria dos casos, o quanto antes — muitas vezes nos primeiros dias. Seguimos sempre a liberação e o protocolo do cirurgião.' },
      { question: 'Vocês se comunicam com meu médico?', answer: 'Sim. Enviamos relatórios de evolução e alinhamos as fases do protocolo sempre que necessário.' },
    ],
  },
  {
    slug: 'dor-na-coluna',
    title: 'Tratamento de Dor na Coluna',
    shortDescription: 'Abordagem moderna para lombalgia, cervicalgia, hérnias de disco e dores irradiadas.',
    description: 'A dor na coluna é uma das principais causas de afastamento do trabalho e perda de qualidade de vida. Nosso tratamento combina terapia manual, exercício terapêutico e educação em dor — a abordagem com maior suporte científico atual — para tratar lombalgias, cervicalgias, hérnias de disco e dores irradiadas.',
    benefits: ['Alívio da dor sem depender apenas de medicamentos', 'Fortalecimento da musculatura estabilizadora', 'Melhora da postura e da mobilidade', 'Autonomia para gerenciar crises', 'Prevenção de recidivas'],
    indications: ['Lombalgia aguda e crônica', 'Cervicalgia e tensão cervical', 'Hérnia de disco', 'Dor ciática', 'Escoliose e alterações posturais'],
    faq: [
      { question: 'Hérnia de disco tem tratamento sem cirurgia?', answer: 'Na grande maioria dos casos, sim. A literatura científica mostra que o tratamento conservador com exercício terapêutico resolve ou controla a maior parte das hérnias sintomáticas.' },
      { question: 'Posso treinar com dor na coluna?', answer: 'Com orientação adequada, o exercício é parte do tratamento. Ajustamos cargas e movimentos para que você continue ativo com segurança.' },
    ],
  },
  {
    slug: 'quiropraxia',
    title: 'Quiropraxia',
    shortDescription: 'Ajustes articulares precisos para alívio de dores e melhora da mobilidade.',
    description: 'A Quiropraxia utiliza ajustes articulares específicos para restaurar a mobilidade das articulações e reduzir quadros de dor, especialmente na coluna vertebral. Na Synergyc, é aplicada por profissionais habilitados e integrada ao plano de tratamento fisioterapêutico.',
    benefits: ['Alívio rápido de tensões e travamentos', 'Melhora da mobilidade articular', 'Complemento eficaz ao tratamento de dores na coluna', 'Sensação imediata de leveza e amplitude'],
    indications: ['Travamentos articulares', 'Dores cervicais e lombares', 'Tensão muscular associada a disfunção articular', 'Cefaleias de origem cervical'],
    faq: [
      { question: 'O estalo do ajuste é perigoso?', answer: 'Não. O som é apenas a liberação de gases dentro da articulação (cavitação). O ajuste é realizado com técnica e segurança por profissional habilitado.' },
      { question: 'Quiropraxia substitui a fisioterapia?', answer: 'São abordagens complementares. O ajuste alivia; o exercício terapêutico consolida o resultado e previne o retorno da dor.' },
    ],
  },
  {
    slug: 'dry-needling',
    title: 'Dry Needling',
    shortDescription: 'Agulhamento a seco para desativação de pontos-gatilho e alívio da dor muscular.',
    description: 'O Dry Needling (agulhamento a seco) utiliza agulhas finas — as mesmas da acupuntura — para desativar pontos-gatilho miofasciais, que são áreas de tensão muscular responsáveis por dores locais e irradiadas. É uma técnica com forte respaldo científico para dor musculoesquelética.',
    benefits: ['Alívio rápido da dor muscular', 'Redução de tensões e contraturas', 'Melhora da amplitude de movimento', 'Efeito potencializado quando combinado ao exercício'],
    indications: ['Pontos-gatilho e dores miofasciais', 'Dores cervicais, lombares e em ombros', 'Cefaleia tensional', 'Dores musculares em atletas'],
    faq: [
      { question: 'Dry Needling dói?', answer: 'Pode haver um desconforto breve durante a contração local, seguido de sensação de relaxamento. A maioria dos pacientes tolera muito bem.' },
      { question: 'É a mesma coisa que acupuntura?', answer: 'Não. Embora use agulhas semelhantes, o Dry Needling é baseado na anatomia e neurofisiologia ocidental, com alvo em pontos-gatilho musculares específicos.' },
    ],
  },
  {
    slug: 'pilates-clinico',
    title: 'Pilates Clínico',
    shortDescription: 'Pilates aplicado à reabilitação, com prescrição individualizada por fisioterapeutas.',
    description: 'O Pilates Clínico da Synergyc é conduzido por fisioterapeutas e integrado ao seu processo de reabilitação. Diferente do Pilates convencional, cada exercício é prescrito com base na sua avaliação, respeitando limitações e acelerando resultados — em aparelhos e solo, em turmas reduzidas.',
    benefits: ['Fortalecimento do core e da musculatura profunda', 'Melhora da postura, equilíbrio e flexibilidade', 'Transição segura da reabilitação para o condicionamento', 'Turmas reduzidas com supervisão próxima', 'Progressão individualizada'],
    indications: ['Dores na coluna', 'Pós-reabilitação de lesões', 'Alterações posturais', 'Gestantes (com liberação médica)', 'Condicionamento com segurança em qualquer idade'],
    faq: [
      { question: 'Qual a diferença do Pilates Clínico para o de estúdio comum?', answer: 'A prescrição. Aqui, cada exercício é escolhido por um fisioterapeuta com base na sua avaliação e nos seus objetivos terapêuticos.' },
      { question: 'Nunca pratiquei. Posso começar?', answer: 'Sim. A avaliação inicial define seu ponto de partida e a progressão é gradual e supervisionada.' },
    ],
  },
  {
    slug: 'liberacao-miofascial',
    title: 'Liberação Miofascial',
    shortDescription: 'Técnicas manuais e instrumentais para reduzir tensões e restaurar o deslizamento dos tecidos.',
    description: 'A Liberação Miofascial atua sobre a fáscia — tecido que envolve músculos e articulações — reduzindo tensões, aderências e restrições de movimento. Utilizamos técnicas manuais e instrumentais integradas ao plano de tratamento.',
    benefits: ['Redução de tensão e rigidez muscular', 'Melhora da mobilidade e da circulação local', 'Recuperação muscular mais eficiente', 'Sensação de relaxamento e bem-estar'],
    indications: ['Tensões musculares crônicas', 'Restrições de mobilidade', 'Recuperação pós-treino', 'Preparação para atividades físicas'],
    faq: [
      { question: 'Com que frequência devo fazer?', answer: 'Depende do objetivo: dentro de um tratamento, segue o plano definido na avaliação; para recuperação esportiva, pode ser periódica.' },
    ],
  },
  {
    slug: 'massoterapia',
    title: 'Massoterapia',
    shortDescription: 'Massagem terapêutica para alívio de tensões, relaxamento e recuperação muscular.',
    description: 'A Massoterapia combina técnicas de massagem terapêutica para aliviar tensões musculares, reduzir o estresse e promover bem-estar. Na Synergyc, é aplicada com objetivo terapêutico e pode ser integrada ao seu tratamento de fisioterapia.',
    benefits: ['Alívio de tensões e dores musculares', 'Redução do estresse e melhora do sono', 'Estímulo à circulação', 'Bem-estar físico e mental'],
    indications: ['Tensão muscular por estresse ou postura', 'Recuperação muscular', 'Dores crônicas como terapia complementar', 'Qualidade de vida'],
    faq: [
      { question: 'Massoterapia é só relaxamento?', answer: 'Não. Com objetivo terapêutico, ela auxilia no controle de dores, na recuperação muscular e no manejo do estresse — sempre com técnica adequada.' },
    ],
  },
  {
    slug: 'reabilitacao-esportiva',
    title: 'Reabilitação Esportiva',
    shortDescription: 'Do tratamento da lesão ao retorno ao esporte, com critérios objetivos de progressão.',
    description: 'A Reabilitação Esportiva trata lesões de atletas amadores e profissionais com foco no retorno seguro ao esporte. Utilizamos critérios objetivos de progressão — força, controle motor, testes funcionais — para decidir cada fase, do consultório ao gesto esportivo.',
    benefits: ['Retorno ao esporte com critérios objetivos', 'Redução do risco de recidiva', 'Ganho de força e potência específicas', 'Transição gradual para o gesto esportivo', 'Prevenção de lesões futuras'],
    indications: ['Lesões musculares (estiramentos)', 'Entorses de tornozelo e joelho', 'Tendinopatias do esporte', 'Pós-operatório de atletas', 'Prevenção e performance'],
    faq: [
      { question: 'Quando posso voltar a treinar?', answer: 'Quando os critérios objetivos forem atingidos — não apenas quando a dor passar. Isso reduz drasticamente o risco de nova lesão.' },
    ],
  },
  {
    slug: 'tratamento-de-tendinopatias',
    title: 'Tratamento de Tendinopatias',
    shortDescription: 'Protocolos de carga progressiva para tendinites e tendinoses com base científica.',
    description: 'Tendinopatias — como as do tendão patelar, de Aquiles, do manguito rotador e dos epicôndilos — exigem tratamento específico: exercício com carga progressiva, a abordagem com melhor evidência científica. Montamos protocolos individualizados com monitoramento de dor e função.',
    benefits: ['Tratamento alinhado à melhor evidência atual', 'Fortalecimento progressivo do tendão', 'Retorno gradual às atividades', 'Redução de recidivas', 'Educação sobre manejo de carga'],
    indications: ['Tendinopatia patelar e de Aquiles', 'Manguito rotador', 'Epicondilite lateral e medial (cotovelo de tenista/golfista)', 'Tendinopatia glútea'],
    faq: [
      { question: 'Repouso resolve tendinite?', answer: 'Em geral, não. O repouso absoluto enfraquece o tendão. O tratamento moderno usa carga progressiva e controlada para estimular a recuperação do tecido.' },
    ],
  },
  {
    slug: 'tratamento-da-dor-cronica',
    title: 'Tratamento da Dor Crônica',
    shortDescription: 'Abordagem biopsicossocial com educação em dor, exercício e terapia manual.',
    description: 'A dor crônica exige mais do que técnicas isoladas: exige compreender o paciente como um todo. Nossa abordagem combina educação em dor, exercício terapêutico gradual e terapia manual, seguindo o modelo biopsicossocial recomendado pelas principais diretrizes internacionais.',
    benefits: ['Redução da intensidade e da frequência da dor', 'Retomada de atividades abandonadas', 'Menos dependência de medicamentos', 'Compreensão dos mecanismos da própria dor', 'Melhora do sono e da qualidade de vida'],
    indications: ['Dor persistente há mais de 3 meses', 'Fibromialgia', 'Dores difusas ou recorrentes', 'Dor lombar crônica', 'Sensibilização central'],
    faq: [
      { question: 'Minha dor é crônica. Ainda tem solução?', answer: 'Sim. Dor crônica não significa dano permanente — significa um sistema de dor sensibilizado, que pode ser retreinado com a abordagem correta.' },
    ],
  },
  {
    slug: 'avaliacao-funcional',
    title: 'Avaliação Funcional',
    shortDescription: 'Análise completa de força, mobilidade e movimento para orientar seu tratamento.',
    description: 'A Avaliação Funcional é o ponto de partida de todo tratamento na Synergyc. Analisamos histórico, força, mobilidade, padrões de movimento e testes específicos para construir um diagnóstico funcional preciso — e um plano de tratamento com metas mensuráveis.',
    benefits: ['Diagnóstico funcional preciso', 'Plano de tratamento com metas claras', 'Linha de base para medir evolução', 'Identificação de fatores de risco', 'Decisões baseadas em dados, não em achismo'],
    indications: ['Início de qualquer tratamento', 'Check-up preventivo do movimento', 'Atletas em pré-temporada', 'Avaliação pré e pós-operatória'],
    faq: [
      { question: 'Quanto tempo dura a avaliação?', answer: 'Em média 50 a 60 minutos, incluindo anamnese, testes físicos e a apresentação do plano inicial de tratamento.' },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
