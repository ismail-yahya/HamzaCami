import {
  ArrowRight,
  Building2,
  FileText,
  Lock,
  Mail,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  CornerFiligree,
  GeometricBorderBand,
  GeometricPatternBg,
  OrnamentDivider,
  RosetteMedallion,
} from '@/components/ui/ornaments';
import { getSettings } from '@/db/repositories/settings-repo';
import { Link } from '@/i18n/navigation';

const SECTIONS = [
  { key: 'controller', icon: Building2 },
  { key: 'collectedData', icon: FileText },
  { key: 'purpose', icon: Lock },
  { key: 'minors', icon: Users },
  { key: 'rights', icon: UserCheck },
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
          size={220}
          className="text-gold-500/12 pointer-events-none absolute -end-20 -top-16 hidden md:block"
        />
        <GeometricBorderBand
          variant="diamonds"
          height={6}
          className="text-gold-500/25 absolute inset-x-0 bottom-0"
        />

        <div className="relative z-10 mx-auto max-w-4xl space-y-4 px-4 py-10 text-start sm:px-6 sm:py-12">
          <span className="border-gold-500/35 text-navy-950 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-1.5 text-xs font-bold shadow-xs">
            <ShieldCheck className="text-gold-600 h-4 w-4" aria-hidden="true" />
            <span>{t('badge')}</span>
          </span>

          <h1 className="text-navy-950 text-3xl font-black tracking-tight sm:text-4xl">
            {t('title')}
          </h1>

          <p className="text-navy-950/75 max-w-3xl text-base leading-relaxed">
            {t('subtitle')}
          </p>

          <p
            dir="ltr"
            className="border-border-subtle text-navy-950/80 inline-flex items-center gap-2 rounded-full border bg-white px-3.5 py-1.5 text-xs font-bold tabular-nums"
          >
            <span>HZ HAMZA CAMİİ YAPTIRMA VE YAŞATMA DERNEĞİ • 34-206-146</span>
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl space-y-10 px-4 py-10 text-start sm:px-6 sm:py-12">
        {/* 5 Numbered Disclosure Cards */}
        <div className="space-y-4">
          {SECTIONS.map(({ key, icon: Icon }, index) => (
            <section
              key={key}
              className="border-border-subtle relative overflow-hidden rounded-3xl border bg-white p-6 text-start shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] sm:p-7"
            >
              <CornerFiligree
                corners="diagonal"
                variant="geometric"
                size={18}
                className="text-gold-500/20"
              />
              <div className="relative z-10 flex items-center gap-3">
                <span className="bg-navy-950 text-gold-400 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="bg-gold-100 text-navy-950 inline-flex h-7 items-center justify-center rounded-full px-2.5 text-xs font-bold tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="text-navy-950 text-lg font-extrabold">
                  {t(`sections.${key}.title`)}
                </h2>
              </div>
              <p className="text-navy-950/80 relative z-10 mt-3 text-sm leading-relaxed sm:text-base">
                {t(`sections.${key}.body`)}
              </p>
            </section>
          ))}
        </div>

        <OrnamentDivider motif="rub-el-hizb" className="text-gold-500/45" />

        {/* Royal Navy Privacy Requests Card */}
        <section className="border-gold-500/35 bg-navy-950 relative overflow-hidden rounded-3xl border p-6 text-start text-white shadow-[0_20px_50px_-20px_rgba(10,22,40,0.28)] sm:p-8">
          <GeometricBorderBand
            variant="diamonds"
            height={5}
            className="text-gold-400/35"
          />
          <GeometricPatternBg
            pattern="mashrabiya"
            opacity={0.05}
            fade="radial"
            className="text-gold-400"
          />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-bold text-white/75">
                {t('contactLabel')}
              </p>
              <p
                dir="ltr"
                className="text-gold-400 text-start text-lg font-bold"
              >
                {email}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${email}`}
                className="bg-gold-500 text-navy-950 hover:bg-gold-400 inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold transition"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span dir="ltr">{email}</span>
              </a>
              <Link
                href="/contact"
                className="hover:border-gold-400 hover:text-gold-400 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-white/30 px-5 text-sm font-bold text-white transition"
              >
                <span>{t('contactPageCta')}</span>
                <ArrowRight
                  className="h-4 w-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
