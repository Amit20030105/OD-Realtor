import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { getBrandFromHost, getConfiguredDomains } from '@/lib/domains';

export const dynamic = 'force-dynamic';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const hdrs = await headers();
  const host = hdrs.get('x-forwarded-host') || hdrs.get('host') || '';
  const hostBrand = getBrandFromHost(host);
  const { realtorOrigin, realtorsOrigin } = getConfiguredDomains();
  const siteUrl = hostBrand === 'realtors' ? realtorsOrigin : realtorOrigin;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/*', '/api/', '/_next/'],
      },
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'Applebot',
          'GPTBot',
          'ChatGPT-User',
          'Google-Extended',
          'PerplexityBot',
          'ClaudeBot',
          'Bytespider',
          'CCBot'
        ],
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
