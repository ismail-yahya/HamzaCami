import { Clock, HeartHandshake, Sparkles, UserCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ServicesTabs } from '@/components/services/ServicesTabs';
import {
  GeometricBorderBand,
  GeometricPatternBg,
  OrnamentDivider,
  RosetteMedallion,
} from '@/components/ui/ornaments';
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
 * Mosque & Community Services page with 4 tabbed Bento categories and
 * Royal Navy free/volunteer banner.
 */
export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('services');

  const trustPills = [
    { icon: UserCheck, label: t('trustImam') },
    { icon: Sparkles, label: t('trustFree') },
    { icon: Clock, label: t('trustHours') },
  ];

  return (
    <>
      {/* Editorial Page Hero */}
      <header className="border-border-subtle/80 relative overflow-hidden border-b bg-white/75">
        <GeometricPatternBg
          pattern="octagram"
          opacity={0.035}
          fade="radial"
          className="text-gold-600"
        />
        <RosetteMedallion
          variant="shamsa-16"
          size={240}
          className="text-gold-500/12 pointer-events-none absolute -end-20 -top-16 hidden md:block"
        />
        <GeometricBorderBand
          variant="diamonds"
          height={6}
          className="text-gold-500/25 absolute inset-x-0 bottom-0"
        />

        <div className="relative z-10 mx-auto max-w-6xl space-y-5 px-4 py-10 text-start sm:px-6 sm:py-12">
          <span className="border-gold-500/35 text-navy-950 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-1.5 text-xs font-bold shadow-xs">
            <HeartHandshake
              className="text-gold-600 h-4 w-4"
              aria-hidden="true"
            />
            <span>{t('badge')}</span>
          </span>

          <h1 className="text-navy-950 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            {t('title')}
          </h1>

          <p className="text-navy-950/75 max-w-3xl text-base leading-relaxed sm:text-lg">
            {t('intro')}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            {trustPills.map((pill) => {
              const Icon = pill.icon;
              return (
                <span
                  key={pill.label}
                  className="border-border-subtle text-navy-950 inline-flex items-center gap-2 rounded-full border bg-white px-3.5 py-1.5 text-xs font-bold"
                >
                  <Icon
                    className="text-gold-600 h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span>{pill.label}</span>
                </span>
              );
            })}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-12">
        <ServicesTabs />

        <OrnamentDivider motif="rub-el-hizb" className="text-gold-500/45" />

        {/* Royal Navy Free Services & Volunteering Banner */}
        <section className="border-gold-500/35 bg-navy-950 relative overflow-hidden rounded-3xl border p-6 text-start text-white shadow-[0_20px_50px_-20px_rgba(10,22,40,0.28)] sm:p-10">
          <GeometricBorderBand
            variant="diamonds"
            height={5}
            className="text-gold-400/35"
          />
          <GeometricPatternBg
            pattern="girih-hex"
            opacity={0.05}
            fade="radial"
            className="text-gold-400"
          />
          <RosetteMedallion
            variant="shamsa-12"
            size={220}
            className="text-gold-400/10 pointer-events-none absolute -end-16 -bottom-16 hidden md:block"
          />

          <div className="relative z-10 space-y-5">
            <span className="border-gold-400/35 bg-gold-500/15 text-gold-400 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('freeBanner.badge')}</span>
            </span>

            <h2 className="text-2xl font-black text-white sm:text-3xl">
              {t('freeBanner.title')}
            </h2>

            <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              {t('freeBanner.description')}
            </p>

            <p className="text-gold-400 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold">
              {t('freeBanner.volunteerAreas')}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact?category=QuranCircles"
                className="bg-gold-500 text-navy-950 hover:bg-gold-400 inline-flex min-h-12 items-center rounded-full px-6 text-sm font-bold shadow-sm transition hover:-translate-y-0.5"
              >
                {t('freeBanner.quranCta')}
              </Link>
              <Link
                href="/contact?category=Volunteering"
                className="hover:border-gold-400 hover:text-gold-400 inline-flex min-h-12 items-center rounded-full border-2 border-white/30 px-6 text-sm font-bold text-white transition"
              >
                {t('freeBanner.volunteerCta')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
