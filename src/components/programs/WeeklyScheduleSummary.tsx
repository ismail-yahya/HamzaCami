import {
  BookOpen,
  Calendar,
  Clock,
  Moon,
  PlayCircle,
  Sunset,
  User,
} from 'lucide-react';
import {
  CornerFiligree,
  GeometricBorderBand,
  StarBadge,
} from '@/components/ui/ornaments';
import type { LectureSeries } from '@/db/repositories/series-repo';
import {
  resolveLocaleText,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';
import { computeAfterPrayerLectureTime } from '@/services/domain/prayer-calculations';

const DAYS: Record<SupportedLocale, string[]> = {
  ar: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  tr: [
    'Pazar',
    'Pazartesi',
    'Salı',
    'Çarşamba',
    'Perşembe',
    'Cuma',
    'Cumartesi',
  ],
  en: [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ],
};

function getTimingDisplay(
  item: LectureSeries,
  locale: SupportedLocale,
  maghribAdhan: string | null,
  maghribOffset: number,
  ishaAdhan: string | null,
  ishaOffset: number,
) {
  if (item.timingMode === 'AfterMaghrib') {
    const label =
      locale === 'ar'
        ? 'بعد المغرب'
        : locale === 'tr'
          ? 'Akşam sonrası'
          : 'After Maghrib';
    const approx = maghribAdhan
      ? `~${computeAfterPrayerLectureTime(maghribAdhan, maghribOffset)}`
      : null;
    return { Icon: Sunset, label, approx };
  }

  if (item.timingMode === 'AfterIsha') {
    const label =
      locale === 'ar'
        ? 'بعد العشاء'
        : locale === 'tr'
          ? 'Yatsı sonrası'
          : 'After Isha';
    const approx = ishaAdhan
      ? `~${computeAfterPrayerLectureTime(ishaAdhan, ishaOffset)}`
      : null;
    return { Icon: Moon, label, approx };
  }

  return {
    Icon: Clock,
    label: null,
    approx: item.fixedTime ?? '',
  };
}

/**
 * Editorial Bento weekly lecture schedule displaying visible series with
 * prayer-relative labels (After Maghrib / After Isha) and approximate times.
 */
export function WeeklyScheduleSummary({
  series,
  locale,
  maghribAdhan,
  maghribOffset,
  ishaAdhan = null,
  ishaOffset = 10,
  variant = 'cards',
}: {
  series: LectureSeries[];
  locale: SupportedLocale;
  maghribAdhan: string | null;
  maghribOffset: number;
  ishaAdhan?: string | null;
  ishaOffset?: number;
  variant?: 'cards' | 'table';
}) {
  if (series.length === 0) {
    return null;
  }

  const heading =
    locale === 'ar'
      ? 'الجدول الأسبوعي للدروس'
      : locale === 'tr'
        ? 'Haftalık Ders Programı'
        : 'Weekly Lecture Schedule';
  const subtitle =
    locale === 'ar'
      ? 'تُلقى الدروس حضورياً في جامع حمزة وتُبثّ مباشرةً مع ترجمة فورية عبر Baian.ai.'
      : locale === 'tr'
        ? 'Dersler Hamza Camii’nde yüz yüze yapılır ve Baian.ai ile anlık çeviriyle canlı yayınlanır.'
        : 'Lessons are held in person at Hamza Mosque and streamed live with instant translation via Baian.ai.';
  const pausedLabel =
    locale === 'ar'
      ? 'متوقف مؤقتاً'
      : locale === 'tr'
        ? 'Ara verildi'
        : 'Paused';
  const watchLabel =
    locale === 'ar'
      ? 'شاهد السلسلة'
      : locale === 'tr'
        ? 'İzle'
        : 'Watch Series';

  return (
    <section className="space-y-6 text-start">
      <div className="flex items-start gap-3.5">
        <StarBadge
          size={44}
          variant="double-ring"
          className="text-gold-500 mt-0.5"
          contentClassName="text-navy-950"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
        </StarBadge>
        <div>
          <h2 className="text-navy-950 text-2xl font-black tracking-tight sm:text-3xl">
            {heading}
          </h2>
          <p className="text-navy-950/70 mt-1 text-sm">{subtitle}</p>
        </div>
      </div>

      {variant === 'table' ? (
        <div className="border-border-subtle relative overflow-hidden rounded-3xl border bg-white shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)]">
          <GeometricBorderBand
            variant="diamonds"
            height={4}
            className="text-gold-500/35"
          />
          <ul className="divide-border-subtle/80 divide-y">
            {series.map((item) => {
              const {
                Icon: TimingIcon,
                label: timingLabel,
                approx,
              } = getTimingDisplay(
                item,
                locale,
                maghribAdhan,
                maghribOffset,
                ishaAdhan,
                ishaOffset,
              );

              return (
                <li
                  key={item.id}
                  className="hover:bg-surface/80 flex flex-col gap-2 px-4 py-3.5 transition sm:px-5 lg:flex-row lg:items-center lg:justify-between lg:gap-4"
                >
                  <div className="flex flex-wrap items-center gap-2 lg:w-64 lg:shrink-0">
                    <span className="bg-navy-950 text-gold-400 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{DAYS[locale][item.dayOfWeek] ?? ''}</span>
                    </span>

                    <span className="border-gold-500/30 bg-gold-100/70 text-navy-950 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold">
                      <TimingIcon
                        className="text-gold-600 h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      {timingLabel ? (
                        <span>{timingLabel}</span>
                      ) : (
                        approx && (
                          <span dir="ltr" className="tabular-nums">
                            {approx}
                          </span>
                        )
                      )}
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-navy-950 text-sm font-extrabold sm:text-base">
                          {resolveLocaleText(item.title, locale)}
                        </h3>
                        {item.status === 'Paused' && (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                            {pausedLabel}
                          </span>
                        )}
                      </div>
                      <p className="text-navy-950/70 flex items-center gap-1.5 text-xs font-medium">
                        <User
                          className="text-gold-600 h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">
                          {resolveLocaleText(item.teacherName, locale)}
                        </span>
                      </p>
                    </div>

                    {item.playlistUrl && (
                      <a
                        href={item.playlistUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-gold-500/40 bg-gold-100/50 text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-gold-400 inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-bold whitespace-nowrap transition sm:min-h-11 sm:px-3.5"
                      >
                        <PlayCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                        <span>{watchLabel}</span>
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {series.map((item) => {
            const {
              Icon: TimingIcon,
              label: timingLabel,
              approx,
            } = getTimingDisplay(
              item,
              locale,
              maghribAdhan,
              maghribOffset,
              ishaAdhan,
              ishaOffset,
            );

            return (
              <article
                key={item.id}
                className="group border-border-subtle hover:border-gold-500/60 relative flex flex-col justify-between gap-4 overflow-hidden rounded-3xl border bg-white p-5 text-start shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(10,22,40,0.16)] sm:p-6"
              >
                <CornerFiligree
                  corners="diagonal"
                  variant="geometric"
                  size={22}
                  className="text-gold-500/25 group-hover:text-gold-500/50 transition"
                />

                <div className="relative z-10 space-y-3">
                  {/* Day & Prayer-Relative Timing Pills */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-navy-950 text-gold-400 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{DAYS[locale][item.dayOfWeek] ?? ''}</span>
                    </span>

                    <span className="border-gold-500/35 bg-gold-100/75 text-navy-950 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold">
                      <TimingIcon
                        className="text-gold-600 h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      {timingLabel ? (
                        <span>{timingLabel}</span>
                      ) : (
                        approx && (
                          <span dir="ltr" className="tabular-nums">
                            {approx}
                          </span>
                        )
                      )}
                    </span>

                    {item.status === 'Paused' && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                        {pausedLabel}
                      </span>
                    )}
                  </div>

                  {/* Title & Teacher + Watch Button Row */}
                  <div className="space-y-2">
                    <h3 className="text-navy-950 text-lg leading-snug font-extrabold">
                      {resolveLocaleText(item.title, locale)}
                    </h3>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-navy-950/75 flex min-w-0 items-center gap-2 text-sm font-medium">
                        <span className="bg-surface text-gold-600 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                          <User className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="truncate">
                          {resolveLocaleText(item.teacherName, locale)}
                        </span>
                      </p>

                      {item.playlistUrl && (
                        <a
                          href={item.playlistUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-gold-500/40 bg-gold-100/50 text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-gold-400 inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition"
                        >
                          <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{watchLabel}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
