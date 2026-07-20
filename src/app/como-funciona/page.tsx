import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import CtaWhatsApp from '@/components/CtaWhatsApp';

export const metadata: Metadata = {
  title: 'Como Funciona',
  description: 'Do agendamento à alta: conheça o fluxo de tratamento da Synergyc, com avaliação detalhada, plano personalizado e evolução monitorada.',
};

const steps = [
  { title: 'Agendamento', text: 'Você agenda sua avaliação pelo WhatsApp, no horário que preferir — de segunda a sexta das 07h às 20h, sábados das 08h às 12h.' },
  { title: 'Avaliação', text: 'Avaliação funcional completa: histórico, exames, testes de força, mobilidade e padrões de movimento. É aqui que entendemos a raiz do problema.' },
  { title: 'Plano de tratamento', text: 'Você recebe um plano individualizado com metas claras, técnicas escolhidas para o seu caso e previsão de sessões.' },
  { title: 'Sessões', text: 'Atendimentos individualizados combinando terapia manual, exercício terapêutico e recursos tecnológicos, sempre com supervisão próxima.' },
  { title: 'Reavaliações', text: 'Em intervalos definidos, medimos sua evolução com indicadores objetivos e ajustamos o plano conforme os resultados.' },
  { title: 'Alta', text: 'A alta acontece com critérios atingidos — função recuperada, dor controlada e orientações para você manter os resultados.' },
];

export default function ComoFuncionaPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Como Funciona' }]} />
      <Section>
        <SectionTitle eyebrow="Como Funciona" title="Um processo claro, do primeiro contato à alta" subtitle="Você sabe exatamente em que etapa está e para onde vai — em todas as fases do tratamento." />
        <ol className="relative mx-auto max-w-2xl space-y-8 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-2rem)] before:w-0.5 before:bg-brand-100">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-6">
              <span className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 font-bold text-white">{i + 1}</span>
              <div className="pb-2">
                <h2 className="font-semibold text-ink">{s.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-500">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-14 text-center"><CtaWhatsApp /></div>
      </Section>
    </>
  );
}
