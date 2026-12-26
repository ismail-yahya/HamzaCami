import { BookOpen, ExternalLink, MessageCircle, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ScholarsArchiveList } from '@/components/events/ScholarsArchiveList';
import { UpcomingEventCard } from '@/components/events/UpcomingEventCard';
import { LiveTranslationGuide } from '@/components/programs/LiveTranslationGuide';
import { SeriesCard } from '@/components/programs/SeriesCard';
import { WeeklyScheduleSummary } from '@/components/programs/WeeklyScheduleSummary';
import {
  CornerFiligree,
  GeometricBorderBand,
  GeometricPatternBg,
  OrnamentDivider,
  RosetteMedallion,
  StarBadge,
} from '@/components/ui/ornaments';
import * as eventsRepo from '@/db/repositories/events-repo';
import * as seriesRepo from '@/db/repositories/series-repo';
import { getSettings } from '@/db/repositories/settings-repo';
import type { SupportedLocale } from '@/services/domain/locale-fallback';
import { getTodayPrayerSchedule } from '@/services/integrations/prayer-time-adapter';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'programs' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

function safeLoadProgramsData() {
  let settings = {
    maghribIqamaOffset: 10,
    ishaIqamaOffset: 10,
    whatsappUrl: '',
    socialLinks: {} as Record<string, string>,
  };
  try {
    settings = getSettings();
  } catch {
    // Use default settings when DB is unavailable
  }

  let upcomingEvents: ReturnType<typeof eventsRepo.findUpcomingPublished> = [];
  let archivedEvents: ReturnType<typeof eventsRepo.findArchivedPublished> = [];
  try {
    upcomingEvents = eventsRepo.findUpcomingPublished();
    archivedEvents = eventsRepo.findArchivedPublished();
  } catch {
    upcomingEvents = [];
    archivedEvents = [];
  }

  const series = seriesRepo.findPublicVisible();

  return { settings, series, upcomingEvents, archivedEvents };
}

/**
 * Multilingual Programs & Lectures page listing all series, live translation
 * guide, upcoming guest events, and visiting scholars archive.
 */
export default async function ProgramsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = (
    rawLocale === 'tr' || rawLocale === 'en' ? rawLocale : 'ar'
  ) as SupportedLocale;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'programs' });
  const prayerSnapshot = await getTodayPrayerSchedule();
  const { settings, series, upcomingEvents, archivedEvents } =
    safeLoadProgramsData();

  const whatsappUrl =
    settings.whatsappUrl ||
    'https://whatsapp.com/channel/0029Vb5tjsDGU3BM5IBOYG3C';

  const quickLinks = [
    ...(series.length > 0
      ? [{ href: '#schedule', label: t('navSchedule') }]
      : []),
    { href: '#translation', label: t('navTranslation') },
    ...(series.length > 0 ? [{ href: '#series', label: t('navSeries') }] : []),
    { href: '#upcoming', label: t('navUpcoming') },
    ...(archivedEvents.length > 0
      ? [{ href: '#archive', label: t('navArchive') }]
      : []),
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
            <BookOpen className="text-gold-600 h-4 w-4" aria-hidden="true" />
            <span>{t('badge')}</span>
          </span>

          <h1 className="text-navy-950 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            {t('title')}
          </h1>

          <p className="text-navy-950/75 max-w-3xl text-base leading-relaxed sm:text-lg">
            {t('subtitle')}
          </p>

          <nav
            aria-label={t('title')}
            className="flex flex-wrap items-center gap-2.5 pt-1"
          >
            {quickLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-border-subtle text-navy-950 hover:border-navy-950 hover:bg-navy-950 inline-flex min-h-11 items-center rounded-full border bg-white px-4 text-xs font-bold transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-12">
        {/* 1. Weekly Schedule Summary */}
        <div id="schedule" className="scroll-mt-28">
          <WeeklyScheduleSummary
            series={series}
            locale={locale}
            maghribAdhan={prayerSnapshot?.adhanTimes.maghrib ?? null}
            maghribOffset={settings.maghribIqamaOffset}
            ishaAdhan={prayerSnapshot?.adhanTimes.isha ?? null}
            ishaOffset={settings.ishaIqamaOffset}
            variant="table"
          />
        </div>

        {/* 2. Live Translation Guide (Baian.ai) */}
        <LiveTranslationGuide
          locale={locale}
          translationUrl={settings.socialLinks.liveTranslation}
        />

        {/* 3. Ongoing Lecture Series Cards */}
        {series.length > 0 && (
          <section id="series" className="scroll-mt-28 space-y-6 text-start">
            <div className="flex items-start gap-3.5">
              <StarBadge
                size={44}
                variant="double-ring"
                className="text-gold-500 mt-0.5"
                contentClassName="text-navy-950"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </StarBadge>
              <div>
                <h2 className="text-navy-950 text-2xl font-black tracking-tight sm:text-3xl">
                  {t('seriesTitle')}
                </h2>
                <p className="text-navy-950/70 mt-1 max-w-2xl text-sm">
                  {t('seriesSubtitle')}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {series.map((item) => (
                <SeriesCard
                  key={item.id}
                  series={item}
                  locale={locale}
                  maghribAdhan={prayerSnapshot?.adhanTimes.maghrib ?? null}
                  maghribOffset={settings.maghribIqamaOffset}
                  ishaAdhan={prayerSnapshot?.adhanTimes.isha ?? null}
                  ishaOffset={settings.ishaIqamaOffset}
                />
              ))}
            </div>
          </section>
        )}

        <OrnamentDivider motif="rub-el-hizb" className="text-gold-500/45" />

        {/* 4. Upcoming Guest Events */}
        <section id="upcoming" className="scroll-mt-28 space-y-6 text-start">
          <div className="flex items-start gap-3.5">
            <StarBadge
              size={44}
              variant="double-ring"
              className="text-gold-500 mt-0.5"
              contentClassName="text-navy-950"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </StarBadge>
            <div>
              <h2 className="text-navy-950 text-2xl font-black tracking-tight sm:text-3xl">
                {t('upcomingTitle')}
              </h2>
              <p className="text-navy-950/70 mt-1 max-w-2xl text-sm">
                {t('upcomingSubtitle')}
              </p>
            </div>
          </div>

          {upcomingEvents.length > 0 ? (
            <div className="space-y-5">
              {upcomingEvents.map((event) => (
                <UpcomingEventCard
                  key={event.id}
                  event={event}
                  locale={locale}
                />
              ))}
            </div>
          ) : (
            <div className="border-gold-500/35 relative overflow-hidden rounded-3xl border bg-white p-6 text-start shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] sm:p-8">
              <CornerFiligree
                corners="diagonal"
                variant="geometric"
                size={24}
                className="text-gold-500/30"
              />
              <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="bg-gold-100 text-gold-600 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-navy-950 text-base font-extrabold">
                      {t('upcomingEmptyTitle')}
                    </h3>
                    <p className="text-navy-950/75 max-w-2xl text-sm leading-relaxed">
                      {t('upcomingEmptyBody')}
                    </p>
                  </div>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gold-500 text-navy-950 hover:bg-gold-400 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold shadow-sm transition hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t('upcomingEmptyCta')}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </section>

        {/* 5. Visiting Scholars Archive */}
        <ScholarsArchiveList events={archivedEvents} locale={locale} />
      </div>
    </>
  );
}
