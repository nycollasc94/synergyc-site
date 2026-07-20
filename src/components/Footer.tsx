import Link from 'next/link';
import Logo from './Logo';
import { site, waLink, mapsLink } from '@/config/site';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-smoke">
      <div className="mx-auto grid max-w-content gap-10 px-6 py-14 md:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm leading-relaxed text-gray-500">{site.slogan}</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-ink">Navegação</h3>
          <ul className="space-y-2.5 text-sm text-gray-500">
            <li><Link className="hover:text-brand-600" href="/sobre">A Clínica</Link></li>
            <li><Link className="hover:text-brand-600" href="/servicos">Serviços</Link></li>
            <li><Link className="hover:text-brand-600" href="/como-funciona">Como Funciona</Link></li>
            <li><Link className="hover:text-brand-600" href="/blog">Blog</Link></li>
            <li><Link className="hover:text-brand-600" href="/faq">Perguntas Frequentes</Link></li>
            <li><Link className="hover:text-brand-600" href="/aplicativo">Aplicativo</Link></li>
            <li><Link className="hover:text-brand-600" href="/area-do-paciente">Área do Paciente</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-ink">Contato</h3>
          <ul className="space-y-2.5 text-sm text-gray-500">
            <li><a className="hover:text-brand-600" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp: {site.phoneDisplay}</a></li>
            <li><a className="hover:text-brand-600" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a className="hover:text-brand-600" href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">@{site.instagram}</a></li>
            <li><a className="hover:text-brand-600" href={mapsLink} target="_blank" rel="noopener noreferrer">{site.address.full}</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-ink">Horários</h3>
          <ul className="space-y-2.5 text-sm text-gray-500">
            {site.hours.map((h) => (
              <li key={h.days}><span className="font-medium text-gray-600">{h.days}:</span> {h.time}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200 py-5 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
