import {
  CalendarDays,
  Clock,
  CloudSun,
  Info,
  Moon,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react';
import {
  NextPrayerCountdown,
  type PrayerTargetEpoch,
} from '@/components/home/NextPrayerCountdown';
import { GeometricPatternBg, StarBadge } from '@/components/ui/ornaments';
import type { PrayerScheduleItem } from '@/services/domain/prayer-calculations';

const PRAYER_LABELS: Record<
  'ar' | 'tr' | 'en',
  Record<PrayerScheduleItem['key'], string>
> = {
  ar: {
    fajr: 'الفجر',
    sunrise: 'الشروق',
    dhuhr: 'الظهر',
    asr: 'العصر',
    maghrib: 'المغرب',
    isha: 'العشاء',
  },
  tr: {
    fajr: 'İmsak',
    sunrise: 'Güneş',
    dhuhr: 'Öğle',
    asr: 'İkindi',
    maghrib: 'Akşam',
    isha: 'Yatsı',
  },
  en: {
    fajr: 'Fajr',
    sunrise: 'Sunrise',
    dhuhr: 'Dhuhr',
    asr: 'Asr',
    maghrib: 'Maghrib',
    isha: 'Isha',
  },
};

const PRAYER_ICONS = {
  fajr: Sunrise,
  sunrise: Sun,
  dhuhr: Sun,
  asr: CloudSun,
  maghrib: Sunset,
  isha: Moon,
} as const;

function istanbulTimeToEpoch(gregorianDDMMYYYY: string, hhmm: string): number {
  const [dd, mm, yyyy] = gregorianDDMMYYYY.split('-');
  return Date.parse(`${yyyy}-${mm}-${dd}T${hhmm}:00+03:00`);
}

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':');
  return Number(h ?? 0) * 60 + Number(m ?? 0);
}

function computeOffsetMinutes(
  adhanTime: string,
  iqamaTime: string | null,
): number | null {
  if (!iqamaTime) {
    return null;
  }
  return (parseMinutes(iqamaTime) - parseMinutes(adhanTime) + 1440) % 1440;
}

/**
 * Daily Prayer & Iqama Schedule card (Departure Board + Islamic Bento)
 * with gold-highlighted Iqama times and fallback states.
 */
export function PrayerTimesCard({
  locale,
  gregorianDate,
  hijriDate,
  prayers,
  isStale,
}: {
  locale: 'ar' | 'tr' | 'en';
  gregorianDate: string;
  hijriDate: string;
  prayers: PrayerScheduleItem[];
  isStale: boolean;
}) {
  const labels = PRAYER_LABELS[locale];
  const targets: PrayerTargetEpoch[] = prayers
    .filter((item) => item.key !== 'sunrise')
    .map((item) => ({
      key: item.key,
      label: labels[item.key],
      epochMs: istanbulTimeToEpoch(gregorianDate, item.adhanTime),
    }));
  const fajrTarget = targets.find((target) => target.key === 'fajr');
  if (fajrTarget) {
    targets.push({
      key: 'fajr-next',
      label: labels.fajr,
      epochMs: fajrTarget.epochMs + 86_400_000,
    });
  }

  const title =
    locale === 'ar'
      ? 'مواقيت الصلاة اليوم في جامع حمزة'
      : locale === 'tr'
        ? 'Hamza Camii Günlük Namaz Vakitleri'
        : "Today's Prayer Times at Hamza Mosque";
  const nextLabel =
    locale === 'ar'
      ? 'الصلاة القادمة'
      : locale === 'tr'
        ? 'Sonraki vakit'
        : 'Next prayer';
  const adhanCol =
    locale === 'ar' ? 'الأذان' : locale === 'tr' ? 'Ezan' : 'Adhan';
  const iqamaCol =
    locale === 'ar' ? 'الإقامة' : locale === 'tr' ? 'Kamet' : 'Iqama';
  const note =
    locale === 'ar'
      ? 'الأوقات باللون الذهبي هي مواعيد الإقامة، أي بدء صلاة الجماعة فعلياً في المسجد.'
      : locale === 'tr'
        ? 'Altın renkli saatler kamet vakitleridir; yani camide cemaatle namazın fiilen başlama saatidir.'
        : 'Gold-highlighted times are Iqama times, when congregational prayer actually begins.';
  const offsetUnit = locale === 'ar' ? 'د' : locale === 'tr' ? 'dk' : 'min';
  const staleMsg =
    locale === 'ar'
      ? 'يتم عرض أحدث بيانات محفوظة مؤقتاً.'
      : locale === 'tr'
        ? 'Önbellekteki en güncel vakitler gösteriliyor.'
        : 'Showing most recently cached schedule.';

  return (
    <section className="relative overflow-hidden rounded-3xl border border-gold-500/20 bg-navy-950 p-6 text-white shadow-lg sm:p-8">
      <GeometricPatternBg
        pattern="mashrabiya"
        opacity={0.04}
        fade="radial"
        className="text-gold-400"
      />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-start">
            <StarBadge
              size={44}
              variant="double-ring"
              className="text-gold-400"
              contentClassName="text-gold-400"
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
            </StarBadge>
            <div>
              <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-white/75">
                <CalendarDays
                  className="h-3.5 w-3.5 text-gold-400"
                  aria-hidden="true"
                />
                <span>
                  {gregorianDate} · {hijriDate}
                </span>
              </p>
            </div>
          </div>
          <NextPrayerCountdown targets={targets} nextLabel={nextLabel} />
        </div>

        {isStale && (
          <p className="mt-4 rounded-xl border border-gold-400/25 bg-white/10 px-3.5 py-2 text-xs text-gold-400">
            {staleMsg}
          </p>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {prayers.map((item) => {
            const Icon = PRAYER_ICONS[item.key];
            const offsetMinutes = computeOffsetMinutes(
              item.adhanTime,
              item.iqamaTime,
            );
            return (
              <div
                key={item.key}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-navy-900/75 p-3.5 text-center transition hover:border-gold-400/40"
              >
                <div>
                  <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-white/80">
                    <Icon
                      className="h-3.5 w-3.5 text-gold-400/90"
                      aria-hidden="true"
                    />
                    <span>{labels[item.key]}</span>
                  </div>
                  <p
                    dir="ltr"
                    className="mt-2 text-xl font-bold tracking-tight text-white tabular-nums"
                  >
                    {item.adhanTime}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/60">{adhanCol}</p>
                </div>

                {item.iqamaTime && (
                  <div className="mt-2.5 rounded-xl border border-gold-500/30 bg-gold-500/15 px-2 py-1.5">
                    <p
                      dir="ltr"
                      className="text-base font-bold text-gold-400 tabular-nums"
                    >
                      {item.iqamaTime}
                    </p>
                    <p className="text-[10px] font-medium text-gold-400/90">
                      {iqamaCol}
                      {offsetMinutes !== null
                        ? ` (+${offsetMinutes} ${offsetUnit})`
                        : ''}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-5 flex items-start gap-2 text-start text-xs text-white/75">
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400"
            aria-hidden="true"
          />
          <span>{note}</span>
        </p>
      </div>
    </section>
  );
}
