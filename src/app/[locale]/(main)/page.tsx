import {
  BookOpenCheck,
  ExternalLink,
  Eye,
  Globe,
  HeartHandshake,
  Languages,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { UpcomingEventCard } from '@/components/events/UpcomingEventCard';
import { HomeHero } from '@/components/home/HomeHero';
import { PrayerTimesCard } from '@/components/home/PrayerTimesCard';
import { RecentLecturesStrip } from '@/components/home/RecentLecturesStrip';
import { WeeklyScheduleSummary } from '@/components/programs/WeeklyScheduleSummary';
import {
  CornerFiligree,
  GeometricPatternBg,
  OrnamentDivider,
  RosetteMedallion,
  StarBadge,
} from '@/components/ui/ornaments';
import * as eventsRepo from '@/db/repositories/events-repo';
import * as scholarsRepo from '@/db/repositories/scholars-repo';
import * as seriesRepo from '@/db/repositories/series-repo';
import { getSettings } from '@/db/repositories/settings-repo';
import { Link } from '@/i18n/navigation';
import { selectNearestUpcomingEvent } from '@/services/domain/event-lifecycle';
import type { SupportedLocale } from '@/services/domain/locale-fallback';
import { buildDailyPrayerSummary } from '@/services/domain/prayer-calculations';
import { getTodayPrayerSchedule } from '@/services/integrations/prayer-time-adapter';
import { getRecentVideos } from '@/services/integrations/youtube-rss-adapter';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

function safeLoadDbData() {
  try {
    const settings = getSettings();
    const upcomingEvents = eventsRepo.findUpcomingPublished();
    const nearestEvent = selectNearestUpcomingEvent(upcomingEvents);
    const visibleSeries = seriesRepo.findPublicVisible();
    const guestScholars = scholarsRepo.findAll();
    return { settings, nearestEvent, visibleSeries, guestScholars };
  } catch {
    return {
      settings: {
        id: 1,
        fajrIqamaOffset: 30,
        dhuhrIqamaOffset: 10,
        asrIqamaOffset: 10,
        maghribIqamaOffset: 10,
        ishaIqamaOffset: 10,
        phoneNumber: '',
        whatsappUrl: '',
        email: '',
        socialLinks: {},
        impactStats: {},
        updatedAt: Date.now(),
      },
      nearestEvent: null,
      visibleSeries: [],
      guestScholars: [],
    };
  }
}

/**
 * Public multilingual Home View (Sacred Editorial + Bento) assembling prayer
 * times, conditional guest event, weekly schedule, lectures, impact, and legal trust strip.
 */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = (
    rawLocale === 'tr' || rawLocale === 'en' ? rawLocale : 'ar'
  ) as SupportedLocale;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'home' });
  const m = await getTranslations({ locale, namespace: 'media' });

  const [prayerSnapshot, recentVideos] = await Promise.all([
    getTodayPrayerSchedule(),
    getRecentVideos(),
  ]);
  const { settings, nearestEvent, visibleSeries, guestScholars } =
    safeLoadDbData();

  const snapshotCards = [
    {
      img: '/images/youth-study-circles-overhead.webp',
      alt: t('snapshot.quranAlt'),
      title: t('snapshot.quranTitle'),
      body: t('snapshot.quranBody'),
      icon: BookOpenCheck,
    },
    {
      img: '/images/lecture-hall-packed.webp',
      alt: t('snapshot.fridayAlt'),
      title: t('snapshot.fridayTitle'),
      body: t('snapshot.fridayBody'),
      icon: Languages,
    },
    {
      img: '/images/iftar-table-sunset.webp',
      alt: t('snapshot.communityAlt'),
      title: t('snapshot.communityTitle'),
      body: t('snapshot.communityBody'),
      icon: HeartHandshake,
    },
  ];

  const impactCards = [
    {
      value: t('impactStats.followersValue'),
      label: t('impactStats.followersLabel'),
      icon: Users,
    },
    {
      value: t('impactStats.instagramValue'),
      label: t('impactStats.instagramLabel'),
      icon: Eye,
    },
    {
      value: t('impactStats.youtubeValue'),
      label: t('impactStats.youtubeLabel'),
      icon: PlayCircle,
    },
    {
      value: t('impactStats.facebookValue'),
      label: t('impactStats.facebookLabel'),
      icon: Globe,
    },
  ];

  return (
    <>
      {/* 1. Editorial Split-Grid Hero */}
      <HomeHero
        badge={t('heroBadge')}
        title={t('heroTitle')}
        subtitle={t('heroSubtitle')}
        primaryCta={t('heroPrimaryCta')}
        secondaryCta={t('heroSecondaryCta')}
        mosqueImageAlt={m('heroMosqueAlt')}
      />

      <div className="mx-auto max-w-6xl space-y-12 px-4 pt-6 pb-12 sm:px-6">
        {/* 2. Daily Prayer & Iqama Schedule */}
        {prayerSnapshot && (
          <PrayerTimesCard
            locale={locale}
            gregorianDate={prayerSnapshot.gregorianDate}
            hijriDate={
              locale === 'ar'
                ? prayerSnapshot.hijriDateAr
                : prayerSnapshot.hijriDateEn
            }
            prayers={buildDailyPrayerSummary(
              prayerSnapshot.adhanTimes,
              settings,
            )}
            isStale={prayerSnapshot.isStale}
          />
        )}

        {/* 3. Conditional Upcoming Guest Event */}
        {nearestEvent && (
          <UpcomingEventCard event={nearestEvent} locale={locale} />
        )}

        {/* 4. Weekly Lecture Schedule */}
        <WeeklyScheduleSummary
          series={visibleSeries}
          locale={locale}
          maghribAdhan={prayerSnapshot?.adhanTimes.maghrib ?? null}
          maghribOffset={settings.maghribIqamaOffset}
          ishaAdhan={prayerSnapshot?.adhanTimes.isha ?? null}
          ishaOffset={settings.ishaIqamaOffset}
        />

        <OrnamentDivider motif="rub-el-hizb" className="text-gold-500/50" />

        {/* 5. Recent Lectures & Guest Scholars */}
        <RecentLecturesStrip
          items={recentVideos.items}
          locale={locale}
          scholars={guestScholars}
          youtubeChannelUrl={
            settings.socialLinks.youtube || 'https://www.youtube.com/@hamzacami'
          }
        />

        {/* 6. Community Snapshot (3 Editorial Cards) */}
        <section className="space-y-6 text-start">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-navy-950 text-2xl font-semibold">
              {t('snapshotTitle')}
            </h2>
            <Link
              href="/services"
              className="text-gold-600 inline-flex min-h-11 items-center text-sm font-semibold hover:underline"
            >
              {t('snapshotCta')}
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {snapshotCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.img}
                  className="group border-border-subtle hover:border-gold-500/50 overflow-hidden rounded-2xl border bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={card.img}
                      alt={card.alt}
                      className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="relative p-5 pt-7">
                    <div className="absolute start-5 -top-5">
                      <StarBadge
                        size={44}
                        variant="filled"
                        className="text-navy-950 drop-shadow-sm"
                        contentClassName="text-gold-400"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </StarBadge>
                    </div>
                    <h3 className="text-navy-950 text-base font-semibold">
                      {card.title}
                    </h3>
                    <p className="text-navy-950/75 mt-2 text-sm leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 7. Digital Impact Bento */}
        <section className="border-gold-500/20 bg-navy-950 relative overflow-hidden rounded-3xl border p-6 text-start text-white shadow-lg sm:p-10">
          <GeometricPatternBg
            pattern="girih-hex"
            opacity={0.05}
            fade="radial"
            className="text-gold-400"
          />
          <RosetteMedallion
            variant="shamsa-12"
            size={240}
            className="text-gold-400/10 pointer-events-none absolute -end-16 -bottom-16 hidden md:block"
          />

          <div className="relative z-10">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              {t('impactTitle')}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              {t('impactSubtitle')}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {impactCards.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.value}
                    className="bg-navy-900/75 hover:border-gold-400/50 rounded-2xl border border-white/10 p-5 transition"
                  >
                    <span className="bg-gold-500/15 text-gold-400 inline-flex h-9 w-9 items-center justify-center rounded-lg">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="text-gold-400 mt-3 text-3xl font-bold tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={
                  settings.whatsappUrl ||
                  'https://whatsapp.com/channel/0029Vb5tjsDGU3BM5IBOYG3C'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold-500 text-navy-950 hover:bg-gold-400 inline-flex min-h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold transition"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t('impactWhatsappCta')}</span>
              </a>
              {[
                {
                  label: 'YouTube',
                  href:
                    settings.socialLinks.youtube ||
                    'https://www.youtube.com/@hamzacami',
                },
                {
                  label: 'Instagram',
                  href:
                    settings.socialLinks.instagram ||
                    'https://www.instagram.com/hamza.cami',
                },
                {
                  label: 'Facebook',
                  href:
                    settings.socialLinks.facebook ||
                    'https://www.facebook.com/profile.php?id=61556220252886',
                },
                {
                  label: 'TikTok',
                  href:
                    settings.socialLinks.tiktok ||
                    'https://www.tiktok.com/@hamza.cami',
                },
                {
                  label: 'Telegram',
                  href:
                    settings.socialLinks.telegram || 'https://t.me/HamzaCami',
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:border-gold-400 hover:text-gold-400 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/25 px-3.5 text-xs font-medium text-white transition"
                >
                  <span>{social.label}</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 opacity-75"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Legal Verification Strip */}
        <section className="border-gold-500/35 bg-gold-100/60 text-navy-950 relative flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl border px-6 py-5 text-start text-sm">
          <CornerFiligree
            corners="diagonal"
            size={24}
            className="text-gold-500/45"
          />
          <div className="relative z-10 flex items-center gap-3.5">
            <span className="bg-navy-950 text-gold-400 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="max-w-3xl leading-relaxed">{t('legalStrip')}</p>
          </div>
          <Link
            href="/about"
            className="text-navy-950 decoration-gold-600 hover:text-gold-600 relative z-10 inline-flex min-h-11 shrink-0 items-center font-semibold underline underline-offset-4 transition"
          >
            {t('legalStripCta')}
          </Link>
        </section>
      </div>
    </>
  );
}
