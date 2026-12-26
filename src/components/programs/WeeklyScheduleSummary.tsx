import { BookOpen, Calendar, Clock, PlayCircle, User } from 'lucide-react';
import type { LectureSeries } from '@/db/repositories/series-repo';
import {
  resolveLocaleText,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';
import { computeAfterMaghribLectureTime } from '@/services/domain/prayer-calculations';

const DAYS: Record<SupportedLocale, string[]> = {
  ar: [
    'الأحد',
    'الإثنين',
    'الثلاثاء',
    'الأربعاء',
    'الخميس',
    'الجمعة',
    'السبت',
  ],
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

/**
 * Reusable compact weekly lecture schedule (Agenda Bento style) displaying
 * visible series and computed After-Maghrib times.
 */
export function WeeklyScheduleSummary({
  series,
  locale,
  maghribAdhan,
  maghribOffset,
}: {
  series: LectureSeries[];
  locale: SupportedLocale;
  maghribAdhan: string | null;
  maghribOffset: number;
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
  const pausedLabel =
    locale === 'ar' ? 'متوقف مؤقتاً' : locale === 'tr' ? 'Ara verildi' : 'Paused';
  const watchLabel =
    locale === 'ar' ? 'شاهد' : locale === 'tr' ? 'İzle' : 'Watch';

  return (
    <section className="space-y-5 text-start">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="text-2xl font-semibold text-navy-950">{heading}</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {series.map((item) => {
          const timeText =
            item.timingMode === 'AfterMaghrib'
              ? maghribAdhan
                ? `~${computeAfterMaghribLectureTime(maghribAdhan, maghribOffset)}`
                : locale === 'ar'
                  ? 'بعد المغرب'
                  : locale === 'tr'
                    ? 'Akşam namazı sonrası'
                    : 'After Maghrib'
              : (item.fixedTime ?? '');

          return (
            <div
              key={item.id}
              className="group relative flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle border-s-4 border-s-gold-500 bg-white p-5 transition hover:border-gold-500/60 hover:shadow-md sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-navy-950">
                    {resolveLocaleText(item.title, locale)}
                  </h3>
                  {item.status === 'Paused' && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                      {pausedLabel}
                    </span>
                  )}
                </div>
                <p className="flex items-center gap-1.5 text-sm text-navy-800/75">
                  <User className="h-3.5 w-3.5 shrink-0 text-gold-600" aria-hidden="true" />
                  <span className="truncate">
                    {resolveLocaleText(item.teacherName, locale)}
                  </span>
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                <div className="inline-flex items-center gap-2 rounded-lg bg-navy-950/5 px-3 py-1.5 text-xs font-medium text-navy-900">
                  <Calendar
                    className="h-3.5 w-3.5 text-gold-600"
                    aria-hidden="true"
                  />
                  <span>{DAYS[locale][item.dayOfWeek] ?? ''}</span>
                  <span className="text-navy-950/30">·</span>
                  <Clock
                    className="h-3.5 w-3.5 text-gold-600"
                    aria-hidden="true"
                  />
                  <span dir="ltr" className="tabular-nums">
                    {timeText}
                  </span>
                </div>
                {item.playlistUrl && (
                  <a
                    href={item.playlistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-gold-600 transition hover:bg-gold-100/70"
                  >
                    <PlayCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{watchLabel}</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
