import {
  ArrowRight,
  BookOpenCheck,
  Calendar,
  ExternalLink,
  Globe,
  HeartHandshake,
  MapPin,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import {
  GeometricBorderBand,
  GeometricPatternBg,
  OrnamentHalo,
  RosetteMedallion,
} from '@/components/ui/ornaments';
import * as eventsRepo from '@/db/repositories/events-repo';
import { getSettings } from '@/db/repositories/settings-repo';
import { Link } from '@/i18n/navigation';
import {
  formatIstanbulDateTime,
  selectNearestUpcomingEvent,
} from '@/services/domain/event-lifecycle';
import {
  resolveLocaleText,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'links' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

function safeLoadLinksData() {
  try {
    const settings = getSettings();
    const nearestEvent = selectNearestUpcomingEvent(
      eventsRepo.findUpcomingPublished(),
    );
    return {
      nearestEvent,
      whatsappUrl:
        settings.whatsappUrl ||
        'https://whatsapp.com/channel/0029Vb5tjsDGU3BM5IBOYG3C',
      mapLocationUrl:
        settings.socialLinks.mapLocation ||
        'https://maps.app.goo.gl/MPUZ6bPm4gqTvA186',
      youtubeUrl:
        settings.socialLinks.youtube || 'https://www.youtube.com/@hamzacami',
      instagramUrl:
        settings.socialLinks.instagram ||
        'https://www.instagram.com/hamza.cami',
      telegramUrl: settings.socialLinks.telegram || 'https://t.me/HamzaCami',
      tiktokUrl:
        settings.socialLinks.tiktok || 'https://www.tiktok.com/@hamza.cami',
      facebookUrl:
        settings.socialLinks.facebook ||
        'https://www.facebook.com/profile.php?id=61556220252886',
    };
  } catch {
    return {
      nearestEvent: null,
      whatsappUrl: 'https://whatsapp.com/channel/0029Vb5tjsDGU3BM5IBOYG3C',
      mapLocationUrl: 'https://maps.app.goo.gl/MPUZ6bPm4gqTvA186',
      youtubeUrl: 'https://www.youtube.com/@hamzacami',
      instagramUrl: 'https://www.instagram.com/hamza.cami',
      telegramUrl: 'https://t.me/HamzaCami',
      tiktokUrl: 'https://www.tiktok.com/@hamza.cami',
      facebookUrl: 'https://www.facebook.com/profile.php?id=61556220252886',
    };
  }
}

/**
 * Standalone mobile-first Quick-Links Hub without heavy main header or footer.
 */
export default async function LinksHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = (
    rawLocale === 'tr' || rawLocale === 'en' ? rawLocale : 'ar'
  ) as SupportedLocale;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'links' });
  const m = await getTranslations({ locale, namespace: 'media' });
  const data = safeLoadLinksData();

  const coreLinks = [
    {
      href: '/programs',
      label: t('prayerTimes'),
      icon: Calendar,
      external: false,
      primary: true,
    },
    {
      href: data.whatsappUrl,
      label: t('whatsapp'),
      icon: MessageCircle,
      external: true,
      primary: false,
    },
    {
      href: data.mapLocationUrl,
      label: t('maps'),
      icon: MapPin,
      external: true,
      primary: false,
    },
    {
      href: data.youtubeUrl,
      label: t('youtube'),
      icon: PlayCircle,
      external: true,
      primary: false,
    },
    {
      href: '/',
      label: t('website'),
      icon: Globe,
      external: false,
      primary: false,
    },
  ] as const;

  const socialLinks = [
    { href: data.instagramUrl, label: 'Instagram' },
    { href: data.telegramUrl, label: 'Telegram' },
    { href: data.tiktokUrl, label: 'TikTok' },
    { href: data.facebookUrl, label: 'Facebook' },
  ] as const;

  return (
    <div className="bg-navy-950 relative min-h-screen overflow-hidden px-4 py-10 text-white">
      <GeometricBorderBand
        variant="diamonds"
        height={5}
        className="text-gold-400/35 absolute inset-x-0 top-0"
      />
      <GeometricPatternBg
        pattern="girih-hex"
        opacity={0.05}
        fade="radial"
        className="text-gold-400"
      />
      <RosetteMedallion
        variant="shamsa-16"
        size={260}
        className="text-gold-400/10 pointer-events-none absolute -end-24 -bottom-24"
      />
      <div
        aria-hidden="true"
        className="bg-gold-500/15 pointer-events-none absolute top-6 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full blur-3xl"
      />

      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center space-y-6">
        {/* Brand Header */}
        <OrnamentHalo size={120} innerScale={0.84} className="text-gold-400/70">
          <div className="border-gold-400/60 bg-navy-900 flex h-20 w-20 items-center justify-center rounded-full border p-3 shadow-xl">
            <img
              src="/images/logo.webp"
              alt={m('logoAlt')}
              className="h-full w-full object-contain"
            />
          </div>
        </OrnamentHalo>

        <div className="space-y-1.5 text-center">
          <h1 className="text-2xl font-black tracking-tight text-white">
            {t('brand')}
          </h1>
          <p className="text-xs leading-relaxed text-white/75">
            {t('tagline')}
          </p>
        </div>

        <LanguageSwitcher
          variant="segmented"
          tone="dark"
          className="w-full max-w-xs"
        />

        {/* Conditional #1 Featured Upcoming Event */}
        <div className="flex w-full flex-col gap-3">
          {data.nearestEvent && (
            <Link
              href="/programs#upcoming"
              className="group bg-gold-500 text-navy-950 hover:bg-gold-400 flex w-full items-center justify-between gap-3 rounded-3xl p-4 text-start shadow-[0_14px_34px_-12px_rgba(201,155,59,0.45)] transition hover:-translate-y-0.5"
            >
              <div className="min-w-0 flex-1 space-y-1">
                <span className="bg-navy-950 text-gold-400 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>{t('upcomingBadge')}</span>
                </span>
                <p className="text-navy-950 truncate text-sm font-black">
                  {resolveLocaleText(data.nearestEvent.title, locale)}
                </p>
                <p className="text-navy-950/75 text-xs font-semibold">
                  {resolveLocaleText(data.nearestEvent.speakerName, locale)} ·{' '}
                  {formatIstanbulDateTime(
                    data.nearestEvent.startsAtEpoch,
                    locale,
                  )}
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          )}

          {/* Ordered Core Action Cards */}
          {coreLinks.map((item) => {
            const Icon = item.icon;
            const classes = item.primary
              ? 'flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-start text-sm font-bold text-navy-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-gold-100'
              : 'flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border border-white/15 bg-navy-900/85 px-4 py-3 text-start text-sm font-semibold text-white transition hover:border-gold-400/60 hover:bg-navy-900';

            const iconBox = item.primary
              ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-gold-400'
              : 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400';

            const inner = (
              <>
                <span className="flex min-w-0 items-center gap-3">
                  <span className={iconBox}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="leading-snug">{item.label}</span>
                </span>
                {item.external ? (
                  <ExternalLink
                    className="h-4 w-4 shrink-0 opacity-70"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className="h-4 w-4 shrink-0 opacity-80 rtl:rotate-180"
                    aria-hidden="true"
                  />
                )}
              </>
            );

            return item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={classes}
              >
                {inner}
              </a>
            ) : (
              <Link key={item.href} href={item.href} className={classes}>
                {inner}
              </Link>
            );
          })}
        </div>

        {/* 2-Column Quick-Access Bento Row */}
        <div className="grid w-full grid-cols-2 gap-3">
          <Link
            href="/services"
            className="bg-navy-900/75 hover:border-gold-400/60 hover:bg-navy-900 flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border border-white/15 p-3.5 text-center text-xs font-bold text-white transition"
          >
            <HeartHandshake
              className="text-gold-400 h-5 w-5"
              aria-hidden="true"
            />
            <span>{t('services')}</span>
          </Link>
          <Link
            href="/contact?category=QuranCircles"
            className="bg-navy-900/75 hover:border-gold-400/60 hover:bg-navy-900 flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border border-white/15 p-3.5 text-center text-xs font-bold text-white transition"
          >
            <BookOpenCheck
              className="text-gold-400 h-5 w-5"
              aria-hidden="true"
            />
            <span>{t('quranCircles')}</span>
          </Link>
        </div>

        {/* Social Dock */}
        <div className="w-full space-y-2.5 pt-1 text-center">
          <p className="text-xs font-semibold text-white/60">{t('followUs')}</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-navy-900/75 hover:border-gold-400 hover:text-gold-400 inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-xs font-bold text-white/90 transition"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        {/* Compact Legal Footer */}
        <p className="inline-flex items-center gap-1.5 pt-3 text-center text-[11px] text-white/60">
          <ShieldCheck
            className="text-gold-400 h-3.5 w-3.5 shrink-0"
            aria-hidden="true"
          />
          <span>{t('legalFooter')}</span>
        </p>
      </div>
    </div>
  );
}
