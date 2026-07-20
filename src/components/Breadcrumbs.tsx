import Link from 'next/link';
import { site } from '@/config/site';

export type Crumb = { label: string; href?: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: site.url },
      ...items.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: c.label,
        ...(c.href ? { item: `${site.url}${c.href}` } : {}),
      })),
    ],
  };
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-content px-6 pt-6 text-xs text-gray-400">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className="flex flex-wrap items-center gap-1.5">
        <li><Link href="/" className="hover:text-brand-600">Início</Link></li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-1.5">
            <span aria-hidden="true">/</span>
            {c.href ? <Link href={c.href} className="hover:text-brand-600">{c.label}</Link> : <span className="text-gray-500">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
