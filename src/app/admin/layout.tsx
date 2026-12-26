import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { IBM_Plex_Sans_Arabic, Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { AdminNav } from '@/components/admin/AdminNav';
import * as submissionsRepo from '@/db/repositories/submissions-repo';
import { getAdminLocale, getAdminMessages, getAdminTranslator } from '@/lib/admin-locale';
import { getAdminLocaleDir } from '@/lib/admin-locale-constants';
import { isAdminAuthenticated } from '@/services/auth/admin-auth';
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

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAdminLocale();
  const t = getAdminTranslator(locale);
  return {
    title: t('meta.title'),
    icons: {
      icon: '/images/logo.webp',
      shortcut: '/images/logo.webp',
      apple: '/images/logo.webp',
    },
  };
}

/**
 * Root shell layout for the `/admin` console outside `[locale]` routing.
 * Applies cookie-backed AR/TR/EN directionality, fonts, and `NextIntlClientProvider`.
 */
export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const locale = await getAdminLocale();
  const messages = getAdminMessages(locale);
  const dir = getAdminLocaleDir(locale);

  let newSubmissionsCount = 0;
  if (await isAdminAuthenticated()) {
    try {
      newSubmissionsCount = submissionsRepo.findFiltered({
        status: 'New',
      }).length;
    } catch {
      newSubmissionsCount = 0;
    }
  }

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${ibmPlexArabic.variable} ${inter.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-surface text-navy-950 antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <AdminNav newSubmissionsCount={newSubmissionsCount} />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
            {children}
          </main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
