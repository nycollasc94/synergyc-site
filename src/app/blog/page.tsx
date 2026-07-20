import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section, SectionTitle } from '@/components/Section';
import { posts, categories, slugifyCategory } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Artigos sobre dor, coluna, exercícios, pilates e saúde — escritos com base científica pela equipe da Synergyc Fisioterapia e Pilates.',
};

export default function BlogPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Blog' }]} />
      <Section>
        <SectionTitle eyebrow="Blog" title="Conteúdo com base científica" subtitle="Informação de qualidade para você entender seu corpo e cuidar melhor da sua saúde." />
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <Link key={c} href={`/blog/categoria/${slugifyCategory(c)}`} className="rounded-full border border-gray-200 px-4 py-1.5 text-xs font-medium text-gray-500 transition hover:border-brand-300 hover:text-brand-600">
              {c}
            </Link>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-2xl border border-gray-100 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-100/60">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-500">{p.category}</span>
              <h2 className="mt-2 font-semibold leading-snug text-ink group-hover:text-brand-600">{p.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">{p.excerpt}</p>
              <p className="mt-4 text-xs text-gray-400">{new Date(p.date + 'T12:00:00').toLocaleDateString('pt-BR')} · {p.readingTime} de leitura</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
