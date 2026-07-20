import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import CtaWhatsApp from '@/components/CtaWhatsApp';
import { site, waLink, mapsLink, mapsEmbed } from '@/config/site';

export const metadata: Metadata = {
  title: 'Contato e Localização',
  description: `Fale com a Synergyc: WhatsApp ${site.phoneDisplay}, ${site.address.full}. Veja o mapa e trace sua rota.`,
};

export default function ContatoPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Contato' }]} />
      <Section>
        <SectionTitle eyebrow="Contato" title="Fale com a Synergyc" subtitle="Estamos prontos para atender você pelos canais abaixo — ou pessoalmente, na clínica." />
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-5">
            {[
              { label: 'WhatsApp', value: site.phoneDisplay, href: waLink() },
              { label: 'Telefone', value: site.phoneDisplay, href: `tel:${site.phone.replace(/\D/g, '')}` },
              { label: 'E-mail', value: site.email, href: `mailto:${site.email}` },
              { label: 'Instagram', value: `@${site.instagram}`, href: `https://instagram.com/${site.instagram}` },
            ].map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 transition hover:border-brand-200 hover:shadow-md">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{c.label}</p>
                  <p className="mt-0.5 font-medium text-ink">{c.value}</p>
                </div>
                <span className="text-brand-500" aria-hidden="true">→</span>
              </a>
            ))}
            <div className="rounded-2xl bg-smoke p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Endereço</p>
              <p className="mt-0.5 font-medium text-ink">{site.address.street}</p>
              <p className="text-sm text-gray-500">{site.address.neighborhood} — {site.address.city}/{site.address.state} · CEP {site.address.zip}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-gray-400">Horários</p>
              {site.hours.map((h) => (
                <p key={h.days} className="text-sm text-gray-500"><span className="font-medium text-gray-600">{h.days}:</span> {h.time}</p>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <CtaWhatsApp />
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-7 py-3.5 text-sm font-semibold text-gray-600 transition hover:border-brand-300 hover:text-brand-600">
                Como Chegar
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
            <iframe
              src={mapsEmbed}
              title="Mapa — localização da Synergyc Fisioterapia e Pilates"
              className="h-full min-h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </Section>
    </>
  );
}
