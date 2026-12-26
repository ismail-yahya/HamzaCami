import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { IBM_Plex_Sans_Arabic, Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import '@/app/globals.css';

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-arabic',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hamzacami.com';

  return {
    metadataBase: new URL(siteUrl),
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        ar: `${siteUrl}/ar`,
        tr: `${siteUrl}/tr`,
        en: `${siteUrl}/en`,
      },
    },
    icons: {
      icon: '/images/logo.webp',
      shortcut: '/images/logo.webp',
      apple: '/images/logo.webp',
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `${siteUrl}/${locale}`,
      type: 'website',
      images: [
        {
          url: `${siteUrl}/images/og-mosque.jpg`,
          width: 1200,
          height: 630,
          type: 'image/jpeg',
          alt: t('title'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: [`${siteUrl}/images/og-mosque.jpg`],
    },
  };
}

/**
 * Root multilingual layout setting `<html lang dir>` and font variables.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hamzacami.com';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Mosque',
    name: 'Hamza Mosque & Foundation | مؤسسة وجامع حمزة',
    alternateName: 'HZ HAMZA CAMİİ YAPTIRMA VE YAŞATMA DERNEĞİ',
    url: `${siteUrl}/${locale}`,
    logo: `${siteUrl}/images/logo.webp`,
    image: `${siteUrl}/images/og-mosque.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ziya Gökalp, Karacaoğlan Sk No:12',
      addressLocality: 'Başakşehir',
      addressRegion: 'İstanbul',
      postalCode: '34100',
      addressCountry: 'TR',
    },
  };

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${ibmPlexArabic.variable} ${inter.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-surface text-navy-950 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
