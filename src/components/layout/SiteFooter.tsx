import { Mail, MapPin, Phone } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import {
  GeometricBorderBand,
  GeometricPatternBg,
  RosetteMedallion,
} from '@/components/ui/ornaments';
import { getSettings } from '@/db/repositories/settings-repo';
import { Link } from '@/i18n/navigation';

function safeGetContact() {
  try {
    const settings = getSettings();
    return {
      phoneNumber: settings.phoneNumber || '+90 505 679 39 23',
      email: settings.email || 'info@hamzacami.com',
      mapLocationUrl:
        settings.socialLinks.mapLocation ||
        'https://maps.app.goo.gl/MPUZ6bPm4gqTvA186',
    };
  } catch {
    return {
      phoneNumber: '+90 505 679 39 23',
      email: 'info@hamzacami.com',
      mapLocationUrl: 'https://maps.app.goo.gl/MPUZ6bPm4gqTvA186',
    };
  }
}

/**
 * Global footer displaying institutional identity, registration credentials,
 * quick navigation links, and accessible contact actions.
 */
export async function SiteFooter() {
  const t = await getTranslations('footer');
  const nav = await getTranslations('nav');
  const m = await getTranslations('media');
  const contact = safeGetContact();

  const quickLinks = [
    { href: '/', label: nav('home') },
    { href: '/programs', label: nav('programs') },
    { href: '/services', label: nav('services') },
    { href: '/about', label: nav('about') },
    { href: '/contact', label: t('visitAndContact') },
    { href: '/links', label: t('linksHub') },
    { href: '/privacy', label: t('privacy') },
  ] as const;

  return (
    <footer className="relative mt-auto overflow-hidden bg-navy-950 text-white/85">
      <GeometricBorderBand
        variant="diamonds"
        height={8}
        className="text-gold-400/30"
      />
      <GeometricPatternBg
        pattern="octagram"
        opacity={0.04}
        fade="radial"
        className="text-gold-400"
      />
      <RosetteMedallion
        variant="shamsa-16"
        size={260}
        className="pointer-events-none absolute -end-20 -bottom-20 hidden text-gold-400/10 md:block"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12">
        <div className="space-y-4 text-start md:col-span-5">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.webp"
              alt={m('logoAlt')}
              className="h-10 w-10 shrink-0 rounded-xl bg-navy-900 object-contain p-1.5 ring-1 ring-gold-500/50"
            />
            <p className="text-base font-semibold text-white">
              {nav('brandShort')}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-white/75">{t('bio')}</p>

          <div className="rounded-xl border border-gold-500/25 bg-navy-900/60 p-4">
            <p className="text-xs leading-relaxed text-gold-400">
              {t('officialNotice')}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <img
                src="/images/icisleri-bakanligi-muhur.svg"
                alt={m('interiorMinistrySealAlt')}
                className="h-10 w-10 rounded bg-white/95 object-contain p-1"
              />
              <img
                src="/images/sivil-toplum-yatay.svg"
                alt={m('civilSocietyLogoAlt')}
                className="h-10 w-auto rounded bg-white/95 object-contain px-2 py-1"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3 text-start md:col-span-3">
          <p className="text-sm font-semibold text-white">{t('quickLinks')}</p>
          <ul className="space-y-1 text-sm">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-10 items-center text-white/80 transition hover:translate-x-0.5 hover:text-gold-400 rtl:hover:-translate-x-0.5"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 text-start text-sm md:col-span-4">
          <p className="font-semibold text-white">{t('contactTitle')}</p>
          <ul className="space-y-3">
            <li>
              <a
                href={contact.mapLocationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 text-white/75 transition hover:text-gold-400"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-500/25 bg-navy-900/80 text-gold-400 transition group-hover:border-gold-400/60">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="leading-relaxed underline-offset-4 group-hover:underline">
                  {t('address')}
                </span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${contact.phoneNumber.replace(/\s+/g, '')}`}
                className="group flex min-h-10 items-center gap-3 text-white/85 transition hover:text-gold-400"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-500/25 bg-navy-900/80 text-gold-400 transition group-hover:border-gold-400/60">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span dir="ltr" className="text-start tabular-nums">
                  {contact.phoneNumber}
                </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="group flex min-h-10 items-center gap-3 text-white/85 transition hover:text-gold-400"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-500/25 bg-navy-900/80 text-gold-400 transition group-hover:border-gold-400/60">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span dir="ltr" className="text-start break-all">
                  {contact.email}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 px-4 py-5 text-center text-xs text-white/60">
        {t('copyright')}
      </div>
    </footer>
  );
}
