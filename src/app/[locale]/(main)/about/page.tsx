import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

const TIMELINE_KEYS = ['y2014', 'y2017', 'y2021', 'y2026'] as const;
const VALUE_KEYS = ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7'] as const;
const FACILITY_KEYS = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'] as const;
const STAT_KEYS = [
  'capacity',
  'area',
  'students',
  'languages',
  'years',
  'programs',
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

const GALLERY_ITEMS = [
  { key: 'youthCircles', src: '/images/youth-study-circles-overhead.webp' },
  { key: 'quranDay', src: '/images/quran-day-banner.webp' },
  { key: 'taraweeh', src: '/images/taraweeh-rows-overhead.webp' },
  { key: 'volunteersTea', src: '/images/volunteers-refreshments-night.webp' },
  { key: 'terrace', src: '/images/terrace-valley-view.webp' },
  { key: 'officialPlaque', src: '/images/plaque-official-sign.webp' },
] as const;

/**
 * About the Foundation page presenting history, values, stats, leadership, and legal card.
 */
export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const g = await getTranslations('gallery');
  const m = await getTranslations('media');

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6">
      <header className="space-y-3 text-start">
        <h1 className="text-3xl font-bold text-navy-950">{t('title')}</h1>
        <p className="max-w-3xl text-base leading-relaxed text-navy-800/80">
          {t('story')}
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STAT_KEYS.map((key) => (
          <div
            key={key}
            className="rounded-xl border border-border-subtle bg-white p-5 text-start"
          >
            <p className="text-2xl font-bold text-gold-600">
              {t(`stats.${key}.value`)}
            </p>
            <p className="mt-1 text-sm text-navy-800/80">
              {t(`stats.${key}.label`)}
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-white p-6 text-start">
          <h2 className="text-xl font-semibold text-navy-900">
            {t('vision.title')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-navy-800/80">
            {t('vision.body')}
          </p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-white p-6 text-start">
          <h2 className="text-xl font-semibold text-navy-900">
            {t('mission.title')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-navy-800/80">
            {t('mission.body')}
          </p>
        </div>
      </section>

      <section className="space-y-4 text-start">
        <div className="rounded-xl border border-gold-500/30 bg-gold-500/10 p-6">
          <h2 className="text-xl font-semibold text-navy-950">
            {t('covenant.title')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-navy-900/85">
            {t('covenant.body')}
          </p>
        </div>
        <h2 className="pt-2 text-2xl font-semibold text-navy-950">
          {t('values.title')}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VALUE_KEYS.map((key) => (
            <div
              key={key}
              className="rounded-xl border border-border-subtle bg-white p-5"
            >
              <h3 className="text-base font-semibold text-navy-900">
                {t(`values.${key}.title`)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-800/80">
                {t(`values.${key}.body`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4 text-start">
        <h2 className="text-2xl font-semibold text-navy-950">
          {t('facilities.title')}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITY_KEYS.map((key) => (
            <li
              key={key}
              className="rounded-xl border border-border-subtle bg-white px-4 py-3 text-sm text-navy-900"
            >
              {t(`facilities.${key}`)}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4 text-start">
        <h2 className="text-2xl font-semibold text-navy-950">
          {t('timeline.title')}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {TIMELINE_KEYS.map((key) => (
            <div
              key={key}
              className="rounded-xl border border-border-subtle bg-white p-5"
            >
              <p className="text-sm font-bold text-gold-600">
                {t(`timeline.${key}.year`)}
              </p>
              <p className="mt-1 text-sm text-navy-900">
                {t(`timeline.${key}.text`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4 text-start">
        <h2 className="text-2xl font-semibold text-navy-950">{g('title')}</h2>
        <p className="max-w-2xl text-sm text-navy-800/80">{g('subtitle')}</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.key}
              className="overflow-hidden rounded-xl border border-border-subtle bg-white"
            >
              <img
                src={item.src}
                alt={g(`${item.key}.alt`)}
                className="h-48 w-full object-cover"
              />
              <figcaption className="space-y-1 p-4">
                <p className="text-sm font-semibold text-navy-900">
                  {g(`${item.key}.title`)}
                </p>
                <p className="text-xs leading-relaxed text-navy-800/80">
                  {g(`${item.key}.caption`)}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-white p-6 text-start">
          <h2 className="text-xl font-semibold text-navy-900">
            {t('leadership.title')}
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-navy-800/85">
            <li>{t('leadership.imam')}</li>
            <li>{t('leadership.founder')}</li>
          </ul>
        </div>
        <div className="rounded-xl border-2 border-gold-500 bg-gold-100/50 p-6 text-start">
          <h2 className="text-xl font-semibold text-navy-950">
            {t('legal.title')}
          </h2>
          <p className="mt-2 text-sm font-medium text-navy-900">
            {t('legal.name')}
          </p>
          <p className="mt-1 text-sm text-navy-800/85">
            {t('legal.regNumber')}: 34-206-146
          </p>
          <p className="mt-1 text-sm text-navy-800/80">{t('legal.address')}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <img
              src="/images/icisleri-bakanligi-muhur.svg"
              alt={m('interiorMinistrySealAlt')}
              className="h-12 w-12 rounded bg-white p-1 object-contain"
            />
            <img
              src="/images/sivil-toplum-yatay.svg"
              alt={m('civilSocietyLogoAlt')}
              className="h-12 w-auto rounded bg-white px-2 py-1 object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
