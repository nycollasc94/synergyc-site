import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import CtaWhatsApp from '@/components/CtaWhatsApp';
import FaqAccordion from '@/components/FaqAccordion';
import { generalFaq } from '@/data/faq';

export const metadata: Metadata = {
  title: 'Perguntas Frequentes',
  description: 'Tire suas dúvidas sobre agendamento, avaliação, horários e tratamentos na Synergyc Fisioterapia e Pilates no Guarujá.',
};

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: generalFaq.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs items={[{ label: 'Perguntas Frequentes' }]} />
      <Section>
        <SectionTitle eyebrow="FAQ" title="Perguntas Frequentes" subtitle="Reunimos as dúvidas mais comuns dos nossos pacientes. Não encontrou a sua? Fale conosco no WhatsApp." />
        <div className="mx-auto max-w-2xl">
          <FaqAccordion items={generalFaq} />
          <div className="mt-10 text-center"><CtaWhatsApp label="Tirar dúvidas no WhatsApp" message="Olá! Vim pelo site e tenho uma dúvida." /></div>
        </div>
      </Section>
    </>
  );
}
