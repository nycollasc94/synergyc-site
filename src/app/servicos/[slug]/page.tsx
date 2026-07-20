import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section } from '@/components/Section';
import CtaWhatsApp from '@/components/CtaWhatsApp';
import FaqAccordion from '@/components/FaqAccordion';
import { services, getService } from '@/data/services';
import { site } from '@/config/site';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  return {
    title: `${service.title} no Guarujá`,
    description: service.shortDescription,
    openGraph: { title: `${service.title} | ${site.shortName}`, description: service.shortDescription },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faq.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumbs items={[{ label: 'Serviços', href: '/servicos' }, { label: service.title }]} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">Serviço</p>
          <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">{service.title}</h1>
          <p className="mt-6 leading-relaxed text-gray-500">{service.description}</p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-smoke p-7">
              <h2 className="mb-4 font-semibold text-ink">Benefícios</h2>
              <ul className="space-y-2.5 text-sm text-gray-500">
                {service.benefits.map((b) => (
                  <li key={b} className="flex gap-2"><span className="text-brand-500" aria-hidden="true">✓</span>{b}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-smoke p-7">
              <h2 className="mb-4 font-semibold text-ink">Indicações</h2>
              <ul className="space-y-2.5 text-sm text-gray-500">
                {service.indications.map((i) => (
                  <li key={i} className="flex gap-2"><span className="text-brand-500" aria-hidden="true">•</span>{i}</li>
                ))}
              </ul>
            </div>
          </div>

          <h2 className="mb-6 mt-14 text-2xl font-semibold text-ink">Perguntas frequentes</h2>
          <FaqAccordion items={service.faq} />

          <div className="mt-12 rounded-2xl bg-brand-600 p-10 text-center">
            <h2 className="text-2xl font-semibold text-white">Comece seu tratamento</h2>
            <p className="mt-2 text-brand-100">Agende sua avaliação e receba um plano personalizado.</p>
            <div className="mt-6">
              <CtaWhatsApp className="!bg-white !text-brand-700 hover:!bg-brand-50" message={`Olá! Vim pelo site e gostaria de saber mais sobre ${service.title}.`} />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
