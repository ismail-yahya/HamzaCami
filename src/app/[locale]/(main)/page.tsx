import {
  BookOpenCheck,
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
  let settings: ReturnType<typeof getSettings> = {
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
  };
  try {
    settings = getSettings();
  } catch {
    // Use default settings when DB is unavailable
  }

  let nearestEvent: eventsRepo.GuestEvent | null = null;
  try {
    nearestEvent = selectNearestUpcomingEvent(
      eventsRepo.findUpcomingPublished(),
    );
  } catch {
    nearestEvent = null;
  }

  const visibleSeries = seriesRepo.findPublicVisible();
  const guestScholars = scholarsRepo.findAll();

  return { settings, nearestEvent, visibleSeries, guestScholars };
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
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 shrink-0 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  ),
                },
                {
                  label: 'Instagram',
                  href:
                    settings.socialLinks.instagram ||
                    'https://www.instagram.com/hamza.cami',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 shrink-0 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                    </svg>
                  ),
                },
                {
                  label: 'Facebook',
                  href:
                    settings.socialLinks.facebook ||
                    'https://www.facebook.com/profile.php?id=61556220252886',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 shrink-0 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  ),
                },
                {
                  label: 'TikTok',
                  href:
                    settings.socialLinks.tiktok ||
                    'https://www.tiktok.com/@hamza.cami',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 shrink-0 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                    </svg>
                  ),
                },
                {
                  label: 'Telegram',
                  href:
                    settings.socialLinks.telegram || 'https://t.me/HamzaCami',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 shrink-0 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                    </svg>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:border-gold-400 hover:text-gold-400 inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/25 px-3.5 text-xs font-medium text-white transition"
                >
                  {social.icon}
                  <span>{social.label}</span>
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
