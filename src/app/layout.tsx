import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Analytics from '@/components/Analytics';
import LocalBusinessSchema from '@/components/LocalBusinessSchema';
import { site } from '@/config/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} — Fisioterapia e Pilates no Guarujá`,
    template: `%s | ${site.shortName} Fisioterapia e Pilates`,
  },
  description: site.description,
  keywords: ['fisioterapia guarujá', 'pilates guarujá', 'fisioterapeuta guarujá', 'dor na coluna', 'reabilitação', 'pilates clínico'],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: site.url,
    siteName: site.name,
    title: `${site.shortName} — Fisioterapia e Pilates no Guarujá`,
    description: site.description,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: site.name }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="font-sans">
        <LocalBusinessSchema />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
