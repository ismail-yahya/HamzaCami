import { OrnamentHalo } from '@/components/ui/OrnamentHalo';
import type { SupportedLocale } from '@/services/domain/locale-fallback';

interface GuestScholar {
  id: string;
  name: Record<SupportedLocale, string>;
  initials: Record<SupportedLocale, string>;
}

const GUEST_SCHOLARS: GuestScholar[] = [
  {
    id: 'issam-al-bashir',
    name: {
      ar: 'د. عصام البشير',
      tr: 'Dr. İsam el-Beşir',
      en: 'Dr. Issam al-Bashir',
    },
    initials: { ar: 'ع ب', tr: 'İB', en: 'IB' },
  },
  {
    id: 'nabil-al-awadi',
    name: {
      ar: 'الشيخ نبيل العوضي',
      tr: 'Şeyh Nebil el-Avadi',
      en: 'Sheikh Nabil al-Awadi',
    },
    initials: { ar: 'ن ع', tr: 'NA', en: 'NA' },
  },
  {
    id: 'muhammad-al-awadi',
    name: {
      ar: 'د. محمد العوضي',
      tr: 'Dr. Muhammed el-Avadi',
      en: 'Dr. Muhammad al-Awadi',
    },
    initials: { ar: 'م ع', tr: 'MA', en: 'MA' },
  },
  {
    id: 'abdulwahhab-al-turayri',
    name: {
      ar: 'د. عبد الوهاب الطريري',
      tr: 'Dr. Abdulvehhab et-Turayri',
      en: 'Dr. Abdulwahhab al-Turayri',
    },
    initials: { ar: 'ع ط', tr: 'AT', en: 'AT' },
  },
  {
    id: 'yusuf-estes',
    name: {
      ar: 'يوسف إستس',
      tr: 'Yusuf Estes',
      en: 'Yusuf Estes',
    },
    initials: { ar: 'ي إ', tr: 'YE', en: 'YE' },
  },
];

/**
 * Compact guest scholars strip cloned from khottwa's TeacherTestimonials design.
 * Scrolls horizontally when there are many scholars.
 */
export function GuestScholarsCard({ locale }: { locale: SupportedLocale }) {
  const heading =
    locale === 'ar'
      ? 'شرُف جامع حمزة باستضافة نخبة من العلماء والدعاة:'
      : locale === 'tr'
        ? 'Hamza Camii’nin ağırladığı seçkin alim ve davetçiler:'
        : 'Hamza Mosque has been honored to host distinguished scholars:';

  const loopScholars = [...GUEST_SCHOLARS, ...GUEST_SCHOLARS];

  return (
    <div className="space-y-4 pt-2">
      <p className="text-base font-semibold text-navy-950">{heading}</p>
      <div className="relative overflow-hidden py-1" dir="ltr">
        <div className="animate-scholars-marquee flex w-max gap-4 px-2 pt-12 pb-3">
          {loopScholars.map((scholar, index) => (
            <div
              key={`${scholar.id}-${index}`}
              dir={locale === 'ar' ? 'rtl' : 'ltr'}
              className="relative w-44 shrink-0 overflow-visible rounded-2xl border border-border-subtle bg-white px-4 pt-9 pb-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_25px_-10px_rgba(197,160,89,0.25)]"
            >
            {/* Islamic pattern background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl"
              style={{
                backgroundImage: "url('/islamic-icon.png')",
                backgroundSize: '40px',
                backgroundRepeat: 'repeat',
                backgroundBlendMode: 'soft-light',
                opacity: 0.02,
              }}
            />

            {/* Soft decorative corner circles */}
            <div className="pointer-events-none absolute top-2 left-2 h-8 w-8 rounded-full bg-gold-500/10" />
            <div className="pointer-events-none absolute right-2 bottom-2 h-8 w-8 rounded-full bg-gold-500/10" />

            {/* Overlapping Circular Avatar */}
            <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <OrnamentHalo size={84} className="text-gold-500/70">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-navy-950 text-base font-bold text-gold-500 shadow-md">
                  {scholar.initials[locale]}
                </div>
              </OrnamentHalo>
            </div>

            {/* Inner Bordered Name Frame */}
            <div className="relative rounded-lg border border-gold-500/50 px-2.5 py-2.5 text-center">
              <div className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-gold-500" />
              <div className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full bg-gold-500" />

              <div className="mx-auto mb-2.5 h-px w-10 bg-gold-500" />

              <cite className="block text-sm font-semibold not-italic text-navy-950">
                {scholar.name[locale]}
              </cite>
            </div>
          </div>
          ))}
        </div>
      </div>
    </div>
  );
}
