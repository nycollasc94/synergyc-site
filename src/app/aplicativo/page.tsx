import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import { site } from '@/config/site';

export const metadata: Metadata = {
  title: 'Acesse nosso Aplicativo',
  description: 'O aplicativo da Synergyc conecta você ao seu tratamento: exercícios, evolução, orientações e comunicação direta com a clínica.',
};

const features = [
  'Exercícios prescritos com vídeos',
  'Acompanhamento da sua evolução',
  'Documentos e prescrições',
  'Comunicados e orientações da equipe',
  'Materiais educativos exclusivos',
];

export default function AplicativoPage() {
  const { playStoreUrl, appStoreUrl, webUrl } = site.app;
  return (
    <>
      <Breadcrumbs items={[{ label: 'Aplicativo' }]} />
      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <SectionTitle center={false} eyebrow="Aplicativo" title="Acesse nosso Aplicativo" subtitle="O site é sua porta de entrada; o aplicativo é seu companheiro de tratamento diário." />
            <ul className="space-y-3 text-sm text-gray-600">
              {features.map((f) => (
                <li key={f} className="flex gap-2.5"><span className="text-brand-500" aria-hidden="true">✓</span>{f}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {playStoreUrl ? (
                <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800">Google Play</a>
              ) : (
                <span className="cursor-not-allowed rounded-xl bg-gray-100 px-6 py-3 text-sm font-semibold text-gray-400">Google Play — em breve</span>
              )}
              {appStoreUrl ? (
                <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800">App Store</a>
              ) : (
                <span className="cursor-not-allowed rounded-xl bg-gray-100 px-6 py-3 text-sm font-semibold text-gray-400">App Store — em breve</span>
              )}
              {webUrl && (
                <a href={webUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-brand-300 px-6 py-3 text-sm font-semibold text-brand-600 transition hover:bg-brand-50">Abrir o aplicativo</a>
              )}
            </div>
            <p className="mt-6 text-xs text-gray-400">
              Já é paciente? Acesse também a <Link href="/area-do-paciente" className="font-semibold text-brand-600 hover:underline">Área do Paciente</Link>.
            </p>
          </div>
          <div className="mx-auto w-full max-w-xs">
            <div className="rounded-[2.5rem] border-8 border-ink bg-gradient-to-b from-brand-50 to-white p-6 shadow-2xl">
              <div className="mx-auto mb-6 h-1.5 w-16 rounded-full bg-gray-200" />
              <div className="space-y-3">
                <div className="h-24 rounded-2xl bg-brand-100" />
                <div className="h-4 w-3/4 rounded bg-gray-100" />
                <div className="h-4 w-1/2 rounded bg-gray-100" />
                <div className="h-16 rounded-2xl bg-smoke" />
                <div className="h-16 rounded-2xl bg-smoke" />
                <div className="h-10 rounded-full bg-brand-500" />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
