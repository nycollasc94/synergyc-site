import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import CtaWhatsApp from '@/components/CtaWhatsApp';
import { team } from '@/data/team';

export const metadata: Metadata = {
  title: 'Nossa Equipe',
  description: 'Conheça a equipe de fisioterapeutas especializados da Synergyc Fisioterapia e Pilates no Guarujá.',
};

export default function EquipePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Equipe' }]} />
      <Section>
        <SectionTitle eyebrow="Equipe" title="Profissionais especializados, cuidado integrado" subtitle="Uma equipe multiprofissional que trabalha em conjunto pela sua evolução." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((p) => (
            <article key={p.slug} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="aspect-[3/4] w-full overflow-hidden bg-smoke">
                <img src={p.photo} alt={`${p.name} — fisioterapeuta da Synergyc`} className="h-full w-full object-cover object-top" />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-ink">{p.name}</h3>
                <p className="mt-1 text-xs font-medium text-brand-500">{p.specialties.join(' · ')}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-500">{p.bio}</p>
                <ul className="mt-3 space-y-1 text-xs text-gray-400">
                  {p.education.map((e) => <li key={e}>• {e}</li>)}
                </ul>
                {p.instagram && (
                  <a href={`https://instagram.com/${p.instagram}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs font-semibold text-brand-600 hover:underline">@{p.instagram}</a>
                )}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-gray-400">Para adicionar ou remover profissionais, edite o arquivo <code className="rounded bg-smoke px-1.5 py-0.5">src/data/team.ts</code>.</p>
        <div className="mt-8 text-center"><CtaWhatsApp /></div>
      </Section>
    </>
  );
}
