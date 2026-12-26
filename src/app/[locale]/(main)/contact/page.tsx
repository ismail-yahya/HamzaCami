import {
  Accessibility,
  Car,
  ExternalLink,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  RegistrationForm,
  type RequestCategory,
} from '@/components/contact/RegistrationForm';
import {
  CornerFiligree,
  GeometricBorderBand,
  GeometricPatternBg,
  RosetteMedallion,
} from '@/components/ui/ornaments';
import { getSettings } from '@/db/repositories/settings-repo';
import type { SupportedLocale } from '@/services/domain/locale-fallback';

const VALID_CATEGORIES = new Set<RequestCategory>([
  'QuranCircles',
  'Ijazah',
  'LifeEvents',
  'Volunteering',
  'GeneralInquiry',
]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

function safeGetContact() {
  try {
    const settings = getSettings();
    return {
      phoneNumber: settings.phoneNumber || '+90 505 679 39 23',
      whatsappUrl:
        settings.whatsappUrl ||
        'https://whatsapp.com/channel/0029Vb5tjsDGU3BM5IBOYG3C',
      email: settings.email || 'info@hamzacami.com',
      mapLocationUrl:
        settings.socialLinks.mapLocation ||
        'https://maps.app.goo.gl/MPUZ6bPm4gqTvA186',
    };
  } catch {
    return {
      phoneNumber: '+90 505 679 39 23',
      whatsappUrl: 'https://whatsapp.com/channel/0029Vb5tjsDGU3BM5IBOYG3C',
      email: 'info@hamzacami.com',
      mapLocationUrl: 'https://maps.app.goo.gl/MPUZ6bPm4gqTvA186',
    };
  }
}

/**
 * Visit & Contact page with quick-contact Bento strip, embedded Google Map,
 * accessibility guidance, and pre-filled categorized registration form.
 */
export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = (
    rawLocale === 'tr' || rawLocale === 'en' ? rawLocale : 'ar'
  ) as SupportedLocale;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'contact' });
  const { category } = await searchParams;
  const initialCategory: RequestCategory =
    category && VALID_CATEGORIES.has(category as RequestCategory)
      ? (category as RequestCategory)
      : 'GeneralInquiry';

  const contact = safeGetContact();

  const quickLinks = [
    { href: '#quick-contact', label: t('navQuick') },
    { href: '#registration-form', label: t('navForm') },
    { href: '#visit-map', label: t('navMap') },
  ];

  const accessibilityItems = [
    { icon: HeartHandshake, label: t('accessibilityWomenHall') },
    { icon: Accessibility, label: t('accessibilityElevator') },
    { icon: Car, label: t('accessibilityParking') },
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
            <MapPin className="text-gold-600 h-4 w-4" aria-hidden="true" />
            <span>{t('badge')}</span>
          </span>

          <h1 className="text-navy-950 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            {t('title')}
          </h1>

          <p className="text-navy-950/75 max-w-3xl text-base leading-relaxed sm:text-lg">
            {t('subtitle')}
          </p>

          <p className="border-border-subtle text-navy-950/85 inline-flex max-w-full items-center gap-2 rounded-full border bg-white px-4 py-2 text-xs font-semibold">
            <MapPin
              className="text-gold-600 h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            />
            <span dir="ltr" className="truncate">
              {t('address')}
            </span>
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

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-12">
        {/* 1. 3-Card Quick Contact Bento Strip */}
        <section
          id="quick-contact"
          className="grid scroll-mt-28 gap-4 text-start md:grid-cols-3"
        >
          {/* Phone */}
          <div className="border-border-subtle relative overflow-hidden rounded-3xl border bg-white p-5 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] sm:p-6">
            <span className="bg-navy-950 text-gold-400 flex h-11 w-11 items-center justify-center rounded-2xl">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-navy-950/65 mt-3 text-xs font-bold">
              {t('phoneLabel')}
            </p>
            <a
              href={`tel:${contact.phoneNumber.replace(/\s+/g, '')}`}
              dir="ltr"
              className="text-navy-950 mt-1 inline-flex min-h-11 items-center text-base font-extrabold tabular-nums transition hover:underline"
            >
              {contact.phoneNumber}
            </a>
          </div>

          {/* WhatsApp (Royal Navy Highlight) */}
          <div className="border-gold-500/40 bg-navy-950 relative overflow-hidden rounded-3xl border p-5 text-white shadow-[0_16px_40px_-18px_rgba(10,22,40,0.28)] sm:p-6">
            <GeometricPatternBg
              pattern="mashrabiya"
              opacity={0.05}
              fade="radial"
              className="text-gold-400"
            />
            <div className="relative z-10 flex h-full flex-col justify-between gap-3">
              <div>
                <span className="bg-gold-500 text-navy-950 flex h-11 w-11 items-center justify-center rounded-2xl">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-xs font-bold text-white/75">
                  {t('whatsappLabel')}
                </p>
              </div>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold-500 text-navy-950 hover:bg-gold-400 inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-5 text-xs font-bold transition"
              >
                <span>{t('whatsappCta')}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="border-border-subtle relative overflow-hidden rounded-3xl border bg-white p-5 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] sm:p-6">
            <span className="bg-navy-950 text-gold-400 flex h-11 w-11 items-center justify-center rounded-2xl">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-navy-950/65 mt-3 text-xs font-bold">
              {t('emailLabel')}
            </p>
            <a
              href={`mailto:${contact.email}`}
              dir="ltr"
              className="text-navy-950 mt-1 inline-flex min-h-11 items-center text-base font-extrabold transition hover:underline"
            >
              {contact.email}
            </a>
          </div>
        </section>

        {/* 2. Split Grid: Form + Map & Visitor Accessibility */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div id="registration-form" className="scroll-mt-28 lg:col-span-7">
            <RegistrationForm
              locale={locale}
              initialCategory={initialCategory}
            />
          </div>

          <div
            id="visit-map"
            className="scroll-mt-28 space-y-6 text-start lg:col-span-5"
          >
            {/* Interactive Google Map Card */}
            <div className="border-border-subtle overflow-hidden rounded-3xl border bg-white shadow-[0_14px_36px_-18px_rgba(10,22,40,0.12)]">
              <iframe
                title={t('mapIframeTitle')}
                src="https://www.google.com/maps?q=Ziya+G%C3%B6kalp,+Karacao%C4%9Flan+Sk+No:12,+34100+Ba%C5%9Fak%C5%9Fehir/%C4%B0stanbul&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
              <div className="space-y-3 p-5 sm:p-6">
                <h2 className="text-navy-950 text-lg font-extrabold">
                  {t('mapTitle')}
                </h2>
                <p className="text-navy-950/75 flex items-start gap-2 text-xs leading-relaxed">
                  <MapPin
                    className="text-gold-600 mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span dir="ltr" className="text-start">
                    {t('address')}
                  </span>
                </p>
                <a
                  href={contact.mapLocationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-navy-950 hover:bg-navy-800 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-bold text-white shadow-xs transition"
                >
                  <Navigation
                    className="text-gold-400 h-4 w-4"
                    aria-hidden="true"
                  />
                  <span>{t('mapCta')}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Visitor Accessibility Card */}
            <div className="border-border-subtle relative overflow-hidden rounded-3xl border bg-white p-6 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)]">
              <CornerFiligree
                corners="diagonal"
                variant="geometric"
                size={18}
                className="text-gold-500/25"
              />
              <h2 className="text-navy-950 relative z-10 text-lg font-extrabold">
                {t('accessibilityTitle')}
              </h2>
              <ul className="relative z-10 mt-4 space-y-3">
                {accessibilityItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.label}
                      className="text-navy-950/80 flex items-start gap-3 text-sm leading-relaxed"
                    >
                      <span className="bg-gold-100 text-gold-600 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="pt-1">{item.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
