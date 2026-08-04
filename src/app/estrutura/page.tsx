import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import CtaWhatsApp from '@/components/CtaWhatsApp';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import { structureAreas, structurePhotos } from '@/data/structure';

export const metadata: Metadata = {
  title: 'Nossa Estrutura',
  description: 'Conheça a estrutura da Synergyc: recepção acolhedora, consultórios privativos, sala de pilates completa, equipamentos modernos e acessibilidade.',
};

export default function EstruturaPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Nossa Estrutura' }]} />
      <Section>
        <SectionTitle eyebrow="Estrutura" title="Um ambiente pensado para a sua recuperação" subtitle="Conforto, tecnologia e acessibilidade em cada detalhe da clínica." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {structureAreas.map((a) => (
            <div key={a.title} className="rounded-2xl bg-smoke p-7">
              <h3 className="mb-2 font-semibold text-ink">{a.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{a.description}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section className="bg-smoke">
        <SectionTitle eyebrow="Galeria" title="Conheça nossos espaços" subtitle="Espaços reais da nossa clínica no Guarujá." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {structurePhotos.map((p) => (
            <figure key={p.src} className="group overflow-hidden rounded-2xl shadow-sm">
              <img src={p.src} alt={p.alt} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
              <figcaption className="bg-white px-4 py-3 text-sm font-medium text-ink">{p.area}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 text-center"><CtaWhatsApp label="Venha nos conhecer" /></div>
      </Section>
    </>
  );
}
