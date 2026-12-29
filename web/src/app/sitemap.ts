import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { getBrandFromHost, getConfiguredDomains } from '@/lib/domains';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const hdrs = await headers();
  const host = hdrs.get('x-forwarded-host') || hdrs.get('host') || '';
  const hostBrand = getBrandFromHost(host);
  const { realtorOrigin, realtorsOrigin } = getConfiguredDomains();
  const baseUrl = hostBrand === 'realtors' ? realtorsOrigin : realtorOrigin;
  const now = new Date();

  const routes = [
    { path: '', changeFrequency: 'daily' as const, priority: 1.0 },
    { path: '/properties', changeFrequency: 'daily' as const, priority: 0.9 },
    { path: '/reels', changeFrequency: 'daily' as const, priority: 0.85 },
    { path: '/blog', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: '/about', changeFrequency: 'monthly' as const, priority: 0.7 },
    { path: '/contact', changeFrequency: 'monthly' as const, priority: 0.75 },
    { path: '/rera', changeFrequency: 'monthly' as const, priority: 0.8 },
    { path: '/services', changeFrequency: 'weekly' as const, priority: 0.85 },
    { path: '/events', changeFrequency: 'weekly' as const, priority: 0.8 },
    { path: '/gallery', changeFrequency: 'weekly' as const, priority: 0.75 },
    { path: '/privacy', changeFrequency: 'yearly' as const, priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly' as const, priority: 0.3 },
    { path: '/disclaimer', changeFrequency: 'yearly' as const, priority: 0.3 },
  ];

  return routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
