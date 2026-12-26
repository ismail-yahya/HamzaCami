import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ServicesTabs } from '@/components/services/ServicesTabs';
import { Link } from '@/i18n/navigation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'services' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

/**
 * Mosque & Community Services page with 4 tabs and free/volunteer banner.
 */
export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('services');

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6">
      <header className="space-y-3 text-start">
        <h1 className="text-3xl font-bold text-navy-950">{t('title')}</h1>
        <p className="max-w-2xl text-base text-navy-800/80">{t('intro')}</p>
      </header>

      <ServicesTabs />

      <section className="rounded-xl bg-navy-900 p-6 text-white sm:p-8">
        <h2 className="text-2xl font-semibold text-gold-400">
          {t('freeBanner.title')}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85">
          {t('freeBanner.description')}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/contact?category=QuranCircles"
            className="rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 transition hover:bg-gold-400"
          >
            {t('freeBanner.quranCta')}
          </Link>
          <Link
            href="/contact?category=Volunteering"
            className="rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            {t('freeBanner.volunteerCta')}
          </Link>
        </div>
      </section>
    </div>
  );
}
