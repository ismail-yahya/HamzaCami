import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ScholarsArchiveList } from '@/components/events/ScholarsArchiveList';
import { UpcomingEventCard } from '@/components/events/UpcomingEventCard';
import { LiveTranslationGuide } from '@/components/programs/LiveTranslationGuide';
import { SeriesCard } from '@/components/programs/SeriesCard';
import { WeeklyScheduleSummary } from '@/components/programs/WeeklyScheduleSummary';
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
  try {
    return {
      settings: getSettings(),
      series: seriesRepo.findPublicVisible(),
      upcomingEvents: eventsRepo.findUpcomingPublished(),
      archivedEvents: eventsRepo.findArchivedPublished(),
    };
  } catch {
    return {
      settings: {
        maghribIqamaOffset: 10,
        socialLinks: {} as Record<string, string>,
      },
      series: [],
      upcomingEvents: [],
      archivedEvents: [],
    };
  }
}

/**
 * Multilingual Programs & Lectures page listing all series, upcoming events, and archive.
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

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
      <header className="space-y-2 text-start">
        <h1 className="text-3xl font-bold text-navy-950">{t('title')}</h1>
        <p className="max-w-3xl text-base text-navy-800/80">{t('subtitle')}</p>
      </header>

      <WeeklyScheduleSummary
        series={series}
        locale={locale}
        maghribAdhan={prayerSnapshot?.adhanTimes.maghrib ?? null}
        maghribOffset={settings.maghribIqamaOffset}
      />

      <LiveTranslationGuide
        locale={locale}
        translationUrl={settings.socialLinks.liveTranslation}
      />

      {series.length > 0 && (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {series.map((item) => (
            <SeriesCard key={item.id} series={item} locale={locale} />
          ))}
        </section>
      )}

      <section className="space-y-4">
        <h2 className="text-start text-2xl font-semibold text-navy-950">
          {t('upcomingTitle')}
        </h2>
        {upcomingEvents.length > 0 ? (
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <UpcomingEventCard key={event.id} event={event} locale={locale} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-border-subtle bg-white p-6 text-start">
            <p className="text-sm leading-relaxed text-navy-900/80">
              {locale === 'ar'
                ? 'لا توجد استضافات خاصة معلنة حالياً — نُعلن عن مواعيد زيارات العلماء والمحاضرات الاستثنائية فور تأكيدها عبر قناة الواتساب الرسمية.'
                : locale === 'tr'
                  ? 'Şu anda duyurulmuş özel bir konukluk bulunmamaktadır — alim ziyaretleri ve özel sohbet tarihleri kesinleştiğinde resmi WhatsApp kanalımızdan duyurulur.'
                  : 'There are no special guest lectures announced at the moment — upcoming scholar visits are announced as soon as they are confirmed on our official WhatsApp channel.'}
            </p>
            <a
              href="https://whatsapp.com/channel/0029Vb5tjsDGU3BM5IBOYG3C"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 transition hover:bg-gold-400"
            >
              {locale === 'ar'
                ? 'اشترك في قناة واتساب للتنبيهات'
                : locale === 'tr'
                  ? 'Duyurular için WhatsApp kanalına katıl'
                  : 'Join WhatsApp Channel for Alerts'}
            </a>
          </div>
        )}
      </section>

      <ScholarsArchiveList events={archivedEvents} locale={locale} />
    </div>
  );
}
