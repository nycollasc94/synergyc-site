import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import { services } from '@/data/services';

export const metadata: Metadata = {
  title: 'Serviços',
  description: 'Fisioterapia ortopédica, pilates clínico, dry needling, quiropraxia, reabilitação esportiva e mais. Conheça todos os serviços da Synergyc no Guarujá.',
};

export default function ServicosPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Serviços' }]} />
      <Section>
        <SectionTitle eyebrow="Serviços" title="Tratamentos para cada necessidade" subtitle="Protocolos individualizados, baseados em evidências, para dor, reabilitação e performance." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} href={`/servicos/${s.slug}`} className="group rounded-2xl border border-gray-100 bg-white p-7 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-100/60">
              <h2 className="mb-2 font-semibold text-ink group-hover:text-brand-600">{s.title}</h2>
              <p className="text-sm leading-relaxed text-gray-500">{s.shortDescription}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-500">Ver detalhes <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
