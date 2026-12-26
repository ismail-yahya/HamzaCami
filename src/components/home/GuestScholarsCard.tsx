import { GeometricPatternBg, OrnamentHalo } from '@/components/ui/ornaments';
import type { GuestScholar } from '@/db/repositories/scholars-repo';
import {
  resolveLocaleText,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';

function resolveImageSrc(image: string): string {
  return image.startsWith('/') || image.startsWith('http')
    ? image
    : `/api/uploads/${image}`;
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(
      /^(أ\.?\s*د\.?|د\.?|الشيخ|الداعية|Prof\.?|Dr\.?|Sheikh|Şeyh)\s+/gi,
      '',
    )
    .trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0]?.[0] ?? ''} ${words[1]?.[0] ?? ''}`.trim();
  }
  return cleaned.slice(0, 2);
}

/**
 * Harmonized guest scholars strip powered by the `guest_scholars` database table.
 * Renders a looping marquee when there are 4+ scholars, or a centered static row otherwise.
 */
export function GuestScholarsCard({
  locale,
  scholars,
  heading,
}: {
  locale: SupportedLocale;
  scholars: GuestScholar[];
  heading?: string;
}) {
  if (scholars.length === 0) {
    return null;
  }

  const displayHeading =
    heading ??
    (locale === 'ar'
      ? 'شرُف جامع حمزة باستضافة نخبة من العلماء والدعاة:'
      : locale === 'tr'
        ? 'Hamza Camii’nin ağırladığı seçkin alim ve davetçiler:'
        : 'Hamza Mosque has been honored to host distinguished scholars:');

  const useMarquee = scholars.length >= 4;
  const renderedScholars = useMarquee ? [...scholars, ...scholars] : scholars;

  const cardGrid = renderedScholars.map((scholar, index) => {
    const displayName = resolveLocaleText(scholar.name, locale);
    return (
      <div
        key={`${scholar.id}-${index}`}
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
        className="border-border-subtle hover:border-gold-500/60 relative w-48 shrink-0 overflow-visible rounded-3xl border bg-white px-4 pt-10 pb-4 shadow-[0_10px_28px_-16px_rgba(10,22,40,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_-14px_rgba(197,160,89,0.28)]"
      >
        {/* Clipped ornamental background layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
        >
          <GeometricPatternBg
            pattern="octagram"
            opacity={0.03}
            fade="radial"
            className="text-gold-600"
          />
          <div className="bg-gold-500/10 absolute start-2 top-2 h-8 w-8 rounded-full" />
          <div className="bg-gold-500/10 absolute end-2 bottom-2 h-8 w-8 rounded-full" />
        </div>

        {/* Overlapping Circular Avatar */}
        <div className="pointer-events-none absolute inset-x-0 -top-10 z-10 flex justify-center">
          <OrnamentHalo size={82} className="text-gold-500/70">
            {scholar.image ? (
              <img
                src={resolveImageSrc(scholar.image)}
                alt={displayName}
                loading="lazy"
                className="h-14 w-14 rounded-full border-2 border-white object-cover shadow-md"
              />
            ) : (
              <div className="bg-navy-950 text-gold-400 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white text-base font-bold shadow-md">
                {getInitials(displayName)}
              </div>
            )}
          </OrnamentHalo>
        </div>

        {/* Inner Bordered Name Frame */}
        <div className="border-gold-500/45 bg-surface/50 relative z-10 rounded-xl border px-2.5 py-2.5 text-center">
          <div className="bg-gold-500 absolute -end-1 -top-1 h-2 w-2 rounded-full" />
          <div className="bg-gold-500 absolute -start-1 -bottom-1 h-2 w-2 rounded-full" />

          <div className="bg-gold-500/70 mx-auto mb-2.5 h-px w-10" />

          <cite className="text-navy-950 block text-sm font-bold not-italic">
            {displayName}
          </cite>
        </div>
      </div>
    );
  });

  return (
    <div className="space-y-4 pt-2">
      <p className="text-navy-950 text-base font-bold">{displayHeading}</p>

      {useMarquee ? (
        <div
          className="relative overflow-hidden py-1 motion-reduce:overflow-x-auto"
          dir="ltr"
        >
          <div
            aria-hidden="true"
            className="from-surface pointer-events-none absolute inset-y-0 start-0 z-20 hidden w-12 bg-gradient-to-r to-transparent sm:block"
          />
          <div
            aria-hidden="true"
            className="from-surface pointer-events-none absolute inset-y-0 end-0 z-20 hidden w-12 bg-gradient-to-l to-transparent sm:block"
          />
          <div
            className="animate-scholars-marquee flex w-max gap-4 px-2 pt-12 pb-3"
            style={{ animationDuration: `${Math.max(24, scholars.length * 4)}s` }}
          >
            {cardGrid}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-4 pt-12 pb-3">
          {cardGrid}
        </div>
      )}
    </div>
  );
}
