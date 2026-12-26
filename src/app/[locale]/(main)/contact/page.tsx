import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  RegistrationForm,
  type RequestCategory,
} from '@/components/contact/RegistrationForm';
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
    };
  } catch {
    return {
      phoneNumber: '+90 505 679 39 23',
      whatsappUrl: 'https://whatsapp.com/channel/0029Vb5tjsDGU3BM5IBOYG3C',
      email: 'info@hamzacami.com',
    };
  }
}

/**
 * Visit & Contact page with pre-filled category support and visitor info.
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

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6">
      <header className="space-y-2 text-start">
        <h1 className="text-3xl font-bold text-navy-950">{t('title')}</h1>
        <p className="text-sm text-navy-800/80">{t('address')}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <RegistrationForm locale={locale} initialCategory={initialCategory} />

        <div className="space-y-5 text-start">
          <div className="rounded-xl border border-border-subtle bg-white p-6">
            <h2 className="text-lg font-semibold text-navy-900">
              {t('directContactTitle')}
            </h2>
            <div className="mt-3 space-y-2 text-sm text-navy-800/85">
              <p dir="ltr" className="text-start">
                <a
                  href={`tel:${contact.phoneNumber.replace(/\s+/g, '')}`}
                  className="hover:text-gold-600 hover:underline"
                >
                  {contact.phoneNumber}
                </a>
              </p>
              <p dir="ltr" className="text-start">
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-gold-600 hover:underline"
                >
                  {contact.email}
                </a>
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-md bg-gold-500 px-3 py-1.5 text-xs font-semibold text-navy-950 transition hover:bg-gold-400"
                >
                  {locale === 'ar'
                    ? 'تواصل عبر واتساب'
                    : locale === 'tr'
                      ? 'WhatsApp ile İletişim'
                      : 'Contact via WhatsApp'}
                </a>
                <a
                  href="https://maps.app.goo.gl/MPUZ6bPm4gqTvA186"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-md border border-navy-900/20 px-3 py-1.5 text-xs font-semibold text-navy-900 transition hover:bg-navy-900/5"
                >
                  {locale === 'ar'
                    ? 'افتح الموقع في خرائط جوجل ↗'
                    : locale === 'tr'
                      ? "Google Haritalar'da Aç ↗"
                      : 'Open in Google Maps ↗'}
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border-subtle bg-white p-6">
            <h2 className="text-lg font-semibold text-navy-900">
              {t('accessibilityTitle')}
            </h2>
            <ul className="mt-2 list-disc space-y-1 ps-5 text-sm text-navy-800/80">
              <li>{t('accessibilityWomenHall')}</li>
              <li>{t('accessibilityElevator')}</li>
              <li>{t('accessibilityParking')}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
