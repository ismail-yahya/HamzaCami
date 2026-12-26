import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import * as eventsRepo from '@/db/repositories/events-repo';
import { Link } from '@/i18n/navigation';
import { selectNearestUpcomingEvent } from '@/services/domain/event-lifecycle';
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

function safeGetNearestEvent() {
  try {
    return selectNearestUpcomingEvent(eventsRepo.findUpcomingPublished());
  } catch {
    return null;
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
  const nearestEvent = safeGetNearestEvent();

  const coreLinks = [
    { href: '/programs', label: t('programs'), external: false },
    {
      href: 'https://whatsapp.com/channel/0029Vb5tjsDGU3BM5IBOYG3C',
      label:
        locale === 'ar'
          ? 'قناة الواتساب — آخر الأخبار وتنبيهات الدروس'
          : locale === 'tr'
            ? 'WhatsApp Kanalı — Duyurular ve Ders Bildirimleri'
            : 'WhatsApp Channel — News & Class Alerts',
      external: true,
    },
    {
      href: 'https://maps.app.goo.gl/MPUZ6bPm4gqTvA186',
      label:
        locale === 'ar'
          ? 'موقع المسجد على خرائط جوجل'
          : locale === 'tr'
            ? "Google Haritalar'da Cami Konumu"
            : 'Mosque Location on Google Maps',
      external: true,
    },
    {
      href: 'https://www.youtube.com/@hamzacami',
      label:
        locale === 'ar'
          ? 'البث المباشر وأرشيف المحاضرات على يوتيوب'
          : locale === 'tr'
            ? "YouTube'da Canlı Yayın ve Sohbet Arşivi"
            : 'Live Streams & Lecture Archive on YouTube',
      external: true,
    },
    {
      href: '/',
      label:
        locale === 'ar'
          ? 'زيارة الموقع الإلكتروني الرسمي (hamzacami.com)'
          : locale === 'tr'
            ? 'Resmi Web Sitesini Ziyaret Et (hamzacami.com)'
            : 'Visit Official Website (hamzacami.com)',
      external: false,
    },
  ] as const;

  const socialLinks = [
    { href: 'https://www.instagram.com/hamza.cami', label: 'Instagram' },
    { href: 'https://t.me/HamzaCami', label: 'Telegram' },
    { href: 'https://www.tiktok.com/@hamza.cami', label: 'TikTok' },
    {
      href: 'https://www.facebook.com/profile.php?id=61556220252886',
      label: 'Facebook',
    },
  ] as const;

  return (
    <div className="min-h-screen bg-navy-950 px-4 py-10 text-white">
      <div className="mx-auto flex max-w-md flex-col items-center space-y-6">
        <img
          src="/images/logo.webp"
          alt={m('logoAlt')}
          className="h-20 w-20 rounded-full object-cover ring-2 ring-gold-500"
        />
        <div className="space-y-1 text-center">
          <h1 className="text-xl font-bold">{t('brand')}</h1>
          <p className="text-xs text-white/70">{t('tagline')}</p>
        </div>

        <LanguageSwitcher />

        <div className="flex w-full flex-col gap-3">
          {nearestEvent && (
            <Link
              href="/programs"
              className="w-full rounded-xl bg-gold-500 px-4 py-3.5 text-center text-sm font-bold text-navy-950 transition hover:bg-gold-400"
            >
              {resolveLocaleText(nearestEvent.title, locale)}
            </Link>
          )}
          {coreLinks.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-4 py-3.5 text-center text-sm font-medium text-white transition hover:border-gold-500"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-4 py-3.5 text-center text-sm font-medium text-white transition hover:border-gold-500"
              >
                {item.label}
              </Link>
            ),
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white/85 transition hover:border-gold-400 hover:text-gold-400"
            >
              {social.label}
            </a>
          ))}
        </div>

        <p className="pt-4 text-center text-[11px] text-white/50">
          {t('legalFooter')}
        </p>
      </div>
    </div>
  );
}
