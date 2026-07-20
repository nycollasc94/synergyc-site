import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import { posts, categories, slugifyCategory } from '@/data/blog';

export function generateStaticParams() {
  return categories.map((c) => ({ categoria: slugifyCategory(c) }));
}

export function generateMetadata({ params }: { params: { categoria: string } }): Metadata {
  const cat = categories.find((c) => slugifyCategory(c) === params.categoria);
  return { title: cat ? `Blog · ${cat}` : 'Blog', description: `Artigos sobre ${cat || 'saúde'} do blog da Synergyc Fisioterapia e Pilates.` };
}

export default function CategoriaPage({ params }: { params: { categoria: string } }) {
  const cat = categories.find((c) => slugifyCategory(c) === params.categoria);
  if (!cat) notFound();
  const filtered = posts.filter((p) => slugifyCategory(p.category) === params.categoria);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: cat }]} />
      <Section>
        <SectionTitle eyebrow="Categoria" title={cat} />
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400">Ainda não há artigos nesta categoria. Em breve!</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {filtered.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-2xl border border-gray-100 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <h2 className="font-semibold leading-snug text-ink group-hover:text-brand-600">{p.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-500">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
