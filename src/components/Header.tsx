'use client';

import { useState } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import CtaWhatsApp from './CtaWhatsApp';

const nav = [
  { href: '/sobre', label: 'A Clínica' },
  { href: '/estrutura', label: 'Estrutura' },
  { href: '/equipe', label: 'Equipe' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/resultados', label: 'Resultados' },
  { href: '/blog', label: 'Blog' },
  { href: '/contato', label: 'Contato' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-content items-center justify-between px-4 lg:px-6">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-gray-600 transition hover:text-brand-600">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/area-do-paciente" className="text-sm font-medium text-gray-500 transition hover:text-brand-600">Área do Paciente</Link>
          <CtaWhatsApp label="Agendar avaliação" className="!px-5 !py-2.5" />
        </div>
        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="border-t border-gray-100 bg-white px-6 py-4 lg:hidden" aria-label="Menu móvel">
          {[...nav, { href: '/area-do-paciente', label: 'Área do Paciente' }, { href: '/aplicativo', label: 'Aplicativo' }].map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block py-3 text-sm font-medium text-gray-700">
              {item.label}
            </Link>
          ))}
          <div className="pt-3"><CtaWhatsApp /></div>
        </nav>
      )}
    </header>
  );
}
