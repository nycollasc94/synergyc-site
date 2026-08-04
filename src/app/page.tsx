import Link from 'next/link';
import { Section, SectionTitle } from '@/components/Section';
import CtaWhatsApp from '@/components/CtaWhatsApp';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import Stars from '@/components/Stars';
import { services } from '@/data/services';
import { testimonials } from '@/data/testimonials';
import { site, mapsLink } from '@/config/site';

const differentials = [
  { title: 'Atendimento individualizado', text: 'Cada paciente é único. Seu plano de tratamento também.', icon: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-3.3 3.6-5 8-5s8 1.7 8 5' },
  { title: 'Avaliação detalhada', text: 'Testes de força, mobilidade e movimento antes de qualquer conduta.', icon: 'M9 5h6M9 9h6M9 13h4M6 3h12a1 1 0 011 1v16a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z' },
  { title: 'Baseado em evidências', text: 'Condutas alinhadas às diretrizes científicas mais atuais.', icon: 'M12 3l8 4v5c0 5-3.4 8-8 9-4.6-1-8-4-8-9V7l8-4z' },
  { title: 'Protocolos personalizados', text: 'Metas claras, progressão planejada e ajustes contínuos.', icon: 'M4 17l5-5 4 4 7-7M16 9h4v4' },
  { title: 'Evolução monitorada', text: 'Reavaliações periódicas com indicadores objetivos.', icon: 'M4 19h16M7 16V9m5 7V5m5 11v-6' },
  { title: 'Foco em resultados', text: 'Alta com critérios — não com achismo.', icon: 'M12 21a9 9 0 100-18 9 9 0 000 18zm0-5a4 4 0 100-8 4 4 0 000 8z' },
  { title: 'Ambiente moderno', text: 'Estrutura confortável, acessível e climatizada.', icon: 'M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6' },
  { title: 'Tecnologia aplicada', text: 'Equipamentos e recursos modernos a serviço da sua reabilitação.', icon: 'M13 2L4 14h6l-1 8 9-12h-6l1-8z' },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 to-white">
        <div className="mx-auto grid max-w-content items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-500">Fisioterapia e Pilates · Guarujá</p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-ink md:text-5xl lg:text-6xl">
              Movimento com ciência.<br />
              <span className="text-brand-500">Cuidado com propósito.</span>
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-gray-500">
              Reabilitação baseada em evidências científicas, avaliação detalhada e acompanhamento próximo — em uma clínica moderna feita para você evoluir.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaWhatsApp />
              <Link href="/sobre" className="inline-flex items-center rounded-full border border-gray-200 px-7 py-3.5 text-sm font-semibold text-gray-600 transition hover:border-brand-300 hover:text-brand-600">
                Conheça a Clínica
              </Link>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full px-4 py-3.5 text-sm font-semibold text-brand-600 hover:underline">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-6.1-7-11a7 7 0 1114 0c0 4.9-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
                Como Chegar
              </a>
            </div>
          </div>
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl shadow-brand-100">
            <img src="/images/clinica/home.jpg" alt="Estúdio de Pilates da Synergyc Fisioterapia e Pilates no Guarujá" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <Section className="bg-smoke">
        <SectionTitle eyebrow="Serviços" title="Especialidades para cada fase da sua recuperação" subtitle="Da dor aguda ao retorno ao esporte — tratamentos com protocolos individualizados." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s) => (
            <Link key={s.slug} href={`/servicos/${s.slug}`} className="group rounded-2xl border border-gray-100 bg-white p-7 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-100/60">
              <h3 className="mb-2 font-semibold text-ink group-hover:text-brand-600">{s.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{s.shortDescription}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-500">Saiba mais <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/servicos" className="text-sm font-semibold text-brand-600 hover:underline">Ver todos os serviços →</Link>
        </div>
      </Section>

      {/* DIFERENCIAIS */}
      <Section>
        <SectionTitle eyebrow="Diferenciais" title="Por que escolher a Synergyc" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map((d) => (
            <div key={d.title} className="rounded-2xl bg-smoke p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d.icon} /></svg>
              </div>
              <h3 className="mb-1.5 text-sm font-semibold text-ink">{d.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{d.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* COMO FUNCIONA */}
      <Section className="bg-smoke">
        <SectionTitle eyebrow="Como funciona" title="Seu caminho até a alta" subtitle="Um processo claro, com etapas definidas e evolução monitorada do início ao fim." />
        <ol className="grid gap-4 md:grid-cols-6">
          {['Agendamento', 'Avaliação', 'Plano de tratamento', 'Sessões', 'Reavaliações', 'Alta'].map((step, i) => (
            <li key={step} className="relative rounded-2xl border border-gray-100 bg-white p-5 text-center">
              <span className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">{i + 1}</span>
              <p className="text-sm font-medium text-ink">{step}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Link href="/como-funciona" className="text-sm font-semibold text-brand-600 hover:underline">Entenda cada etapa →</Link>
        </div>
      </Section>

      {/* DEPOIMENTOS */}
      <Section>
        <SectionTitle eyebrow="Depoimentos" title="O que nossos pacientes dizem" />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={i} className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
              <Stars rating={t.rating} />
              <blockquote className="mt-4 text-sm leading-relaxed text-gray-600">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-ink">{t.name}{t.service && <span className="block text-xs font-normal text-gray-400">{t.service}</span>}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* CTA FINAL */}
      <section className="bg-brand-600">
        <div className="mx-auto max-w-content px-6 py-16 text-center md:py-20">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Pronto para viver sem dor?</h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-100">Agende sua avaliação e receba um plano de tratamento feito para você.</p>
          <div className="mt-8">
            <CtaWhatsApp className="!bg-white !text-brand-700 hover:!bg-brand-50" />
          </div>
        </div>
      </section>
    </>
  );
}
