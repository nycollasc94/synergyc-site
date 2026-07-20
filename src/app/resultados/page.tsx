import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import CtaWhatsApp from '@/components/CtaWhatsApp';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import Stars from '@/components/Stars';
import { results } from '@/data/results';
import { testimonials } from '@/data/testimonials';
import { getGoogleReviews } from '@/lib/googleReviews';

export const metadata: Metadata = {
  title: 'Resultados e Depoimentos',
  description: 'Casos reais de recuperação e depoimentos de pacientes da Synergyc Fisioterapia e Pilates no Guarujá.',
};

export default async function ResultadosPage() {
  const google = await getGoogleReviews();
  const shown = results.filter((r) => r.consentOnFile);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Resultados' }]} />
      <Section>
        <SectionTitle eyebrow="Resultados" title="Antes e Depois" subtitle="Casos reais de pacientes que autorizaram formalmente a divulgação (Termo de Consentimento de Uso de Imagem)." />
        {shown.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-brand-200 bg-brand-50/50 p-10 text-center">
            <p className="font-medium text-brand-700">Em breve, casos reais de recuperação.</p>
            <p className="mt-2 text-sm text-gray-500">Esta área exibirá imagens de antes e depois, com descrição do caso, tempo de tratamento e categoria da lesão — sempre com autorização formal do paciente.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {shown.map((r) => (
              <article key={r.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <div className="grid grid-cols-2 gap-1 p-1">
                  <ImagePlaceholder label="Antes" className="aspect-square rounded-xl" />
                  <ImagePlaceholder label="Depois" className="aspect-square rounded-xl" />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-brand-50 px-3 py-1 font-medium text-brand-600">{r.category}</span>
                    <span className="rounded-full bg-smoke px-3 py-1 text-gray-500">{r.duration}</span>
                  </div>
                  <h2 className="mt-3 font-semibold text-ink">{r.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500">{r.description}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </Section>

      <Section className="bg-smoke" id="depoimentos">
        <SectionTitle eyebrow="Depoimentos" title="Avaliações dos nossos pacientes" />
        {google ? (
          <div className="mb-10 flex flex-col items-center gap-2">
            <div className="flex items-center gap-3">
              <span className="text-4xl font-bold text-ink">{google.rating.toFixed(1)}</span>
              <Stars rating={google.rating} />
            </div>
            <p className="text-sm text-gray-500">{google.totalReviews} avaliações no Google</p>
          </div>
        ) : (
          <p className="mb-10 text-center text-sm text-gray-400">
            ★ Integração com Google Reviews preparada — preencha as chaves no arquivo <code className="rounded bg-white px-1.5 py-0.5">.env</code> para exibir a nota e as avaliações reais automaticamente.
          </p>
        )}
        <div className="grid gap-5 md:grid-cols-3">
          {(google?.reviews?.length ? google.reviews.map((r) => ({ name: r.author, text: r.text, rating: r.rating, service: r.time })) : testimonials).map((t, i) => (
            <figure key={i} className="rounded-2xl border border-gray-100 bg-white p-7">
              <Stars rating={t.rating} />
              <blockquote className="mt-4 text-sm leading-relaxed text-gray-600">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-ink">{t.name}{t.service && <span className="block text-xs font-normal text-gray-400">{t.service}</span>}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 text-center"><CtaWhatsApp /></div>
      </Section>
    </>
  );
}
