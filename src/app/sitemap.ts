import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { posts, categories, slugifyCategory } from '@/data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ['', '/sobre', '/estrutura', '/equipe', '/servicos', '/como-funciona', '/resultados', '/blog', '/faq', '/contato', '/aplicativo'].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: p === '' ? 1 : 0.8,
  }));
  const servicePages = services.map((s) => ({
    url: `${site.url}/servicos/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));
  const blogPages = posts.map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));
  const categoryPages = categories.map((c) => ({
    url: `${site.url}/blog/categoria/${slugifyCategory(c)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }));
  return [...staticPages, ...servicePages, ...blogPages, ...categoryPages];
}
