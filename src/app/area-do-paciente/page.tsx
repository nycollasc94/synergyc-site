import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import { site } from '@/config/site';

export const metadata: Metadata = {
  title: 'Área do Paciente',
  description: 'Acesse sua área exclusiva: exercícios, evolução, documentos e orientações do seu tratamento na Synergyc.',
  robots: { index: false },
};

export default function AreaDoPacientePage() {
  const { webUrl } = site.app;
  return (
    <>
      <Breadcrumbs items={[{ label: 'Área do Paciente' }]} />
      <Section>
        <div className="mx-auto max-w-md">
          <SectionTitle eyebrow="Área do Paciente" title="Acesse seu tratamento" subtitle="Exercícios, vídeos, evolução, documentos e orientações — tudo em um só lugar." />
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
            {webUrl ? (
              <a href={webUrl} target="_blank" rel="noopener noreferrer" className="block w-full rounded-full bg-brand-500 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-brand-600">
                Entrar na Área do Paciente
              </a>
            ) : (
              <>
                {/*
                  INTEGRAÇÃO COM O APLICATIVO (SSO):
                  Quando o aplicativo expuser URL de login/APIs, configure
                  NEXT_PUBLIC_APP_WEB_URL no .env — este botão passará a
                  direcionar o paciente direto para o login do app.
                  A arquitetura está preparada para SSO (login único) e
                  compartilhamento de autenticação via token quando as APIs
                  do aplicativo estiverem disponíveis.
                */}
                <p className="text-center text-sm leading-relaxed text-gray-500">
                  A Área do Paciente é acessada pelo nosso aplicativo. A integração com login único (SSO) já está preparada e será ativada assim que o app estiver publicado.
                </p>
                <Link href="/aplicativo" className="mt-5 block w-full rounded-full bg-brand-500 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-brand-600">
                  Conhecer o Aplicativo
                </Link>
              </>
            )}
            <p className="mt-4 text-center text-xs text-gray-400">Dúvidas de acesso? Fale conosco no WhatsApp.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
