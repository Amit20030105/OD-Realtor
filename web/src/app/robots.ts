import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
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
    sitemap: 'https://odrealtor.com/sitemap.xml',
    host: 'https://odrealtor.com',
  };
}
