import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getSettings } from '@/db/repositories/settings-repo';

const SECTION_KEYS = [
  'controller',
  'collectedData',
  'purpose',
  'minors',
  'rights',
] as const;

function safeGetEmail(): string {
  try {
    return getSettings().email || 'info@hamzacami.com';
  } catch {
    return 'info@hamzacami.com';
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privacy' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

/**
 * Privacy Policy & KVKK Law No. 6698 disclosure page.
 */
export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('privacy');
  const email = safeGetEmail();

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 text-start sm:px-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-navy-950">{t('title')}</h1>
        <p className="text-sm text-navy-800/80">{t('subtitle')}</p>
      </header>

      <div className="space-y-6">
        {SECTION_KEYS.map((key) => (
          <section
            key={key}
            className="rounded-xl border border-border-subtle bg-white p-6"
          >
            <h2 className="text-lg font-semibold text-navy-900">
              {t(`sections.${key}.title`)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-800/85">
              {t(`sections.${key}.body`)}
            </p>
          </section>
        ))}
      </div>

      <p className="text-sm text-navy-800/85">
        {t('contactLabel')}:{' '}
        <a
          href={`mailto:${email}`}
          dir="ltr"
          className="font-medium text-navy-950 hover:text-gold-600 hover:underline"
        >
          {email}
        </a>
      </p>
    </div>
  );
}
