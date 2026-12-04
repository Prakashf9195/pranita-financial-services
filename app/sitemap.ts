import type { MetadataRoute } from 'next';
import { articles } from '@/lib/blog';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://pranita-financial-services.pages.dev';
  const staticRoutes = ['', '/about', '/services', '/blog', '/contact'].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : route === '/blog' ? 0.9 : 0.7,
  }));
  const articleRoutes = articles.map((article) => ({
    url: `${base}/blog/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: 'yearly' as const,
    priority: 0.65,
  }));
  return [...staticRoutes, ...articleRoutes];
}
