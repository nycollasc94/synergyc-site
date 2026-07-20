// ============================================================
// CONFIGURAÇÃO CENTRAL DO SITE — edite os dados da clínica aqui
// ============================================================
export const site = {
  name: 'Synergyc Fisioterapia e Pilates',
  shortName: 'Synergyc',
  slogan: 'Movimento com ciência. Cuidado com propósito.',
  description:
    'Clínica de Fisioterapia e Pilates no Guarujá. Atendimento individualizado, tratamento baseado em evidências científicas e estrutura moderna.',
  url: 'https://www.synergycfisio.com.br', // ajustar quando o domínio for definido
  phone: '+55 13 98142-7661',
  phoneDisplay: '(13) 98142-7661',
  whatsapp: '5513981427661',
  whatsappMessage:
    'Olá! Vim pelo site da Synergyc e gostaria de agendar uma avaliação.',
  email: 'synergycfisio@gmail.com',
  instagram: 'synergycfisio',
  address: {
    street: 'Av. Alameda das Margaridas, 440',
    neighborhood: 'Vila Santo Antônio',
    city: 'Guarujá',
    state: 'SP',
    zip: '11432-240',
    full: 'Av. Alameda das Margaridas, 440 - Vila Santo Antônio, Guarujá/SP - CEP 11432-240',
  },
  hours: [
    { days: 'Segunda a Sexta', time: '07h às 20h' },
    { days: 'Sábado', time: '08h às 12h' },
  ],
  mapsQuery: 'Av.+Alameda+das+Margaridas,+440,+Vila+Santo+Antônio,+Guarujá+-+SP,+11432-240',
  app: {
    playStoreUrl: process.env.NEXT_PUBLIC_APP_PLAYSTORE_URL || '',
    appStoreUrl: process.env.NEXT_PUBLIC_APP_APPSTORE_URL || '',
    webUrl: process.env.NEXT_PUBLIC_APP_WEB_URL || '',
  },
};

export const waLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message || site.whatsappMessage)}`;

export const mapsLink = `https://www.google.com/maps/dir/?api=1&destination=${site.mapsQuery}`;
export const mapsEmbed = `https://www.google.com/maps?q=${site.mapsQuery}&output=embed`;
