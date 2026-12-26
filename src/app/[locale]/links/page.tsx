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
    {
      href: data.instagramUrl,
      label: 'Instagram',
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
      href: data.telegramUrl,
      label: 'Telegram',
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
    {
      href: data.tiktokUrl,
      label: 'TikTok',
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
      href: data.facebookUrl,
      label: 'Facebook',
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
                className="bg-navy-900/75 hover:border-gold-400 hover:text-gold-400 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 px-4 text-xs font-bold text-white/90 transition"
              >
                {social.icon}
                <span>{social.label}</span>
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
