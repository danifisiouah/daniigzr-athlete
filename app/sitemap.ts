import type { MetadataRoute } from 'next';
import { siteConfig } from '@/content/landing';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/privacidad-datos', '/aviso-legal', '/cookies'];

  return routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'yearly',
    priority: route === '' ? 1 : 0.3,
  }));
}
