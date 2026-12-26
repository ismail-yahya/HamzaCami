import {
  ExternalLink,
  Globe,
  Headphones,
  Languages,
  QrCode,
  Radio,
} from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import {
  GeometricBorderBand,
  GeometricPatternBg,
  RosetteMedallion,
  StarBadge,
} from '@/components/ui/ornaments';
import type { SupportedLocale } from '@/services/domain/locale-fallback';

/**
 * 3-step live multilingual translation guide styled as a royal navy editorial
 * stepper card using Baian.ai.
 */
export async function LiveTranslationGuide({
  locale,
  translationUrl,
}: {
  locale: SupportedLocale;
  translationUrl?: string;
}) {
  const t = await getTranslations({
    locale,
    namespace: 'programs.translation',
  });

  const steps = [
    { icon: QrCode, text: t('step1') },
    { icon: Globe, text: t('step2') },
    { icon: Headphones, text: t('step3') },
  ];

  return (
    <section
      id="translation"
      className="border-gold-500/35 bg-navy-950 relative scroll-mt-28 overflow-hidden rounded-3xl border text-start text-white shadow-[0_20px_50px_-20px_rgba(10,22,40,0.28)]"
    >
      <GeometricBorderBand
        variant="diamonds"
        height={5}
        className="text-gold-400/35"
      />
      <GeometricPatternBg
        pattern="girih-hex"
        opacity={0.05}
        fade="radial"
        className="text-gold-400"
      />
      <RosetteMedallion
        variant="shamsa-12"
        size={220}
        className="text-gold-400/10 pointer-events-none absolute -end-16 -bottom-16 hidden md:block"
      />

      <div className="relative z-10 space-y-6 p-6 sm:p-9">
        <div>
          <span className="border-gold-400/35 bg-gold-500/15 text-gold-400 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold">
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('badge')}</span>
          </span>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
            {t('title')}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base">
            {t('intro')}
          </p>
        </div>

        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            return (
              <li
                key={index}
                className="bg-navy-900/80 hover:border-gold-400/45 rounded-2xl border border-white/10 p-5 transition"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <StarBadge
                      size={40}
                      variant="double-ring"
                      className="text-gold-400"
                      contentClassName="text-sm font-black text-white"
                    >
                      {index + 1}
                    </StarBadge>
                    <span className="text-gold-400 text-xs font-bold">
                      {t('stepLabel')} {index + 1}
                    </span>
                  </div>
                  <span className="bg-gold-500/15 text-gold-400 flex h-9 w-9 items-center justify-center rounded-xl">
                    <StepIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-white/85">
                  {step.text}
                </p>
              </li>
            );
          })}
        </ol>

        {translationUrl && (
          <a
            href={translationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold-500 text-navy-950 hover:bg-gold-400 inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 text-sm font-bold shadow-sm transition hover:-translate-y-0.5"
          >
            <Radio className="h-4 w-4" aria-hidden="true" />
            <span>{t('cta')}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
}
