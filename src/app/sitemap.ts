import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';

const PUBLIC_PATHS = [
  '',
  '/programs',
  '/services',
  '/about',
  '/contact',
  '/links',
  '/privacy',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hamzacami.com';
  const lastModified = new Date();

  return PUBLIC_PATHS.flatMap((path) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, `${siteUrl}/${locale}${path}`]),
    );

    return routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified,
      changeFrequency:
        path === '' || path === '/programs' ? 'daily' : 'monthly',
      priority: path === '' ? 1 : path === '/programs' ? 0.9 : 0.7,
      alternates: { languages },
    }));
  });
}
