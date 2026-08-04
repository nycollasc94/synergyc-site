import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import CtaWhatsApp from '@/components/CtaWhatsApp';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export const metadata: Metadata = {
  title: 'Sobre a Clínica',
  description: 'Conheça a Synergyc Fisioterapia e Pilates: história, missão, visão e valores de uma clínica moderna no Guarujá, baseada em ciência e humanização.',
};

export default function SobrePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Sobre a Clínica' }]} />
      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <SectionTitle center={false} eyebrow="Sobre a Clínica" title="Uma clínica construída sobre ciência, tecnologia e cuidado humano" />
            <div className="space-y-4 leading-relaxed text-gray-500">
              <p>A Synergyc Fisioterapia e Pilates nasceu no Guarujá com um propósito claro: elevar o padrão da reabilitação na região, unindo o que há de mais atual na ciência do movimento a um atendimento verdadeiramente humano.</p>
              <p>Acreditamos que fisioterapia de excelência começa com uma avaliação criteriosa, se constrói com protocolos personalizados e se comprova com evolução mensurável. Por isso, cada paciente tem um plano próprio, metas definidas e reavaliações periódicas.</p>
              <p>Nossa equipe multiprofissional trabalha de forma integrada, em uma estrutura moderna, confortável e acessível — porque o ambiente também faz parte do tratamento.</p>
            </div>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-lg shadow-brand-100"><img src="/images/clinica/consultorio.jpg" alt="Consultório da Synergyc Fisioterapia e Pilates" className="h-full w-full object-cover" /></div>
        </div>
      </Section>
      <Section className="bg-smoke">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: 'Missão', text: 'Devolver movimento, função e qualidade de vida por meio de tratamentos baseados em evidências científicas e cuidado individualizado.' },
            { title: 'Visão', text: 'Ser referência em fisioterapia e pilates clínico na Baixada Santista, reconhecida pela excelência técnica e pela experiência do paciente.' },
            { title: 'Valores', text: 'Ciência, ética, humanização, transparência, evolução contínua e compromisso com resultados reais.' },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl border border-gray-100 bg-white p-8">
              <h3 className="mb-3 text-lg font-semibold text-brand-600">{v.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{v.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center"><CtaWhatsApp /></div>
      </Section>
    </>
  );
}
