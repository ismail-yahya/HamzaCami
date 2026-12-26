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
    return { settings, nearestEvent, visibleSeries };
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
  const { settings, nearestEvent, visibleSeries } = safeLoadDbData();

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
      {/* 1. Daylight Editorial Hero (adapted from owais.media) */}
      <HomeHero
        badge={t('heroBadge')}
        titleLine1={t('heroTitleLine1')}
        titleLine2={t('heroTitleLine2')}
        subtitle={t('heroSubtitle')}
        primaryCta={t('heroPrimaryCta')}
        secondaryCta={t('heroSecondaryCta')}
        mosqueAlt={m('heroMosqueAlt')}
        pillLive={t('heroPillLive')}
        pillFree={t('heroPillFree')}
        proof={{
          followersValue: t('heroProof.followersValue'),
          followersLabel: t('heroProof.followersLabel'),
          studentsValue: t('heroProof.studentsValue'),
          studentsLabel: t('heroProof.studentsLabel'),
          fridayValue: t('heroProof.fridayValue'),
          fridayLabel: t('heroProof.fridayLabel'),
        }}
      />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6">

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
      />

      <OrnamentDivider motif="rub-el-hizb" className="text-gold-500/50" />

      {/* 5. Recent Lectures & Guest Scholars */}
      <RecentLecturesStrip items={recentVideos.items} locale={locale} />

      {/* 6. Community Snapshot (3 Editorial Cards) */}
      <section className="space-y-6 text-start">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold text-navy-950">
            {t('snapshotTitle')}
          </h2>
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-gold-600 hover:underline"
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
                className="group overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-xs transition hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-md"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={card.img}
                    alt={card.alt}
                    className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="relative p-5 pt-7">
                  <div className="absolute -top-5 start-5">
                    <StarBadge
                      size={44}
                      variant="filled"
                      className="text-navy-950 drop-shadow-sm"
                      contentClassName="text-gold-400"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </StarBadge>
                  </div>
                  <h3 className="text-base font-semibold text-navy-950">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-950/75">
                    {card.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Digital Impact Bento */}
      <section className="relative overflow-hidden rounded-3xl border border-gold-500/20 bg-navy-950 p-6 text-start text-white shadow-lg sm:p-10">
        <GeometricPatternBg
          pattern="girih-hex"
          opacity={0.05}
          fade="radial"
          className="text-gold-400"
        />
        <RosetteMedallion
          variant="shamsa-12"
          size={240}
          className="pointer-events-none absolute -end-16 -bottom-16 hidden text-gold-400/10 md:block"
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
                  className="rounded-2xl border border-white/10 bg-navy-900/75 p-5 transition hover:border-gold-400/50"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500/15 text-gold-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-3xl font-bold text-gold-400 tabular-nums">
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
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-gold-500 px-5 text-sm font-semibold text-navy-950 transition hover:bg-gold-400"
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
                href: settings.socialLinks.telegram || 'https://t.me/HamzaCami',
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/25 px-3.5 text-xs font-medium text-white transition hover:border-gold-400 hover:text-gold-400"
              >
                <span>{social.label}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Legal Verification Strip */}
      <section className="relative flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl border border-gold-500/35 bg-gold-100/60 px-6 py-5 text-start text-sm text-navy-950">
        <CornerFiligree
          corners="diagonal"
          size={24}
          className="text-gold-500/45"
        />
        <div className="relative z-10 flex items-center gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-gold-400">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="max-w-3xl leading-relaxed">{t('legalStrip')}</p>
        </div>
        <Link
          href="/about"
          className="relative z-10 inline-flex min-h-11 shrink-0 items-center font-semibold text-navy-950 underline decoration-gold-600 underline-offset-4 transition hover:text-gold-600"
        >
          {t('legalStripCta')}
        </Link>
      </section>
      </div>
    </>
  );
}
