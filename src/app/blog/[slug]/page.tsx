import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Section } from '@/components/Section';
import CtaWhatsApp from '@/components/CtaWhatsApp';
import { posts, getPost } from '@/data/blog';
import { site } from '@/config/site';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: 'article' },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: post.title }]} />
      <Section>
        <article className="mx-auto max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-500">{post.category}</span>
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">{post.title}</h1>
          <p className="mt-3 text-sm text-gray-400">{new Date(post.date + 'T12:00:00').toLocaleDateString('pt-BR')} · {post.readingTime} de leitura</p>
          <div className="mt-8 space-y-5 leading-relaxed text-gray-600">
            {post.content.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </div>
          <div className="mt-12 rounded-2xl bg-smoke p-8 text-center">
            <p className="font-medium text-ink">Sente algo parecido com o que leu aqui?</p>
            <div className="mt-4"><CtaWhatsApp /></div>
          </div>
        </article>
      </Section>
    </>
  );
}
