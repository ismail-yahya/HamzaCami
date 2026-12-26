'use client';

import {
  Calendar,
  ChevronDown,
  Clock,
  ExternalLink,
  Moon,
  Sunset,
  User,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import {
  CornerFiligree,
  GeometricBorderBand,
  GeometricPatternBg,
} from '@/components/ui/ornaments';
import type { LectureSeries } from '@/db/repositories/series-repo';
import { cn } from '@/lib/utils';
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

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

/**
 * Compact ongoing lecture series card with Day + Time overlaid on the cover
 * image, title, presenter underneath, a simple YouTube button, and an
 * expandable details disclosure.
 */
export function SeriesCard({
  series,
  locale,
  maghribAdhan = null,
  maghribOffset = 10,
  ishaAdhan = null,
  ishaOffset = 10,
}: {
  series: LectureSeries;
  locale: SupportedLocale;
  maghribAdhan?: string | null;
  maghribOffset?: number;
  ishaAdhan?: string | null;
  ishaOffset?: number;
}) {
  const t = useTranslations('programs.seriesCard');
  const [expanded, setExpanded] = useState(false);

  const title = resolveLocaleText(series.title, locale);
  const teacher = resolveLocaleText(series.teacherName, locale);
  const description = resolveLocaleText(series.description, locale);
  const dayLabel = DAYS[locale][series.dayOfWeek] ?? '';

  const timing = (() => {
    if (series.timingMode === 'AfterMaghrib') {
      return {
        Icon: Sunset,
        label: t('afterMaghrib'),
        approx: maghribAdhan
          ? `~${computeAfterPrayerLectureTime(maghribAdhan, maghribOffset)}`
          : null,
      };
    }
    if (series.timingMode === 'AfterIsha') {
      return {
        Icon: Moon,
        label: t('afterIsha'),
        approx: ishaAdhan
          ? `~${computeAfterPrayerLectureTime(ishaAdhan, ishaOffset)}`
          : null,
      };
    }
    return {
      Icon: Clock,
      label: null,
      approx: series.fixedTime ?? '',
    };
  })();

  const TimingIcon = timing.Icon;

  return (
    <article className="group border-border-subtle hover:border-gold-500/60 relative flex flex-col overflow-hidden rounded-2xl border bg-white text-start shadow-[0_8px_24px_-14px_rgba(10,22,40,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(10,22,40,0.16)]">
      {/* Cover Image with Overlaid Day + Time (or Slim Royal Navy Ribbon) */}
      {series.coverImage ? (
        <div className="bg-navy-950 relative h-40 w-full overflow-hidden">
          <img
            src={
              series.coverImage.startsWith('/') ||
              series.coverImage.startsWith('http')
                ? series.coverImage
                : `/api/uploads/${series.coverImage}`
            }
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="from-navy-950/75 via-navy-950/10 to-navy-950/45 pointer-events-none absolute inset-0 bg-gradient-to-b"
          />
          <div className="absolute inset-x-2.5 top-2.5 flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {dayLabel && (
                <span className="border-gold-400/35 bg-navy-950/90 text-gold-400 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold">
                  <Calendar className="h-3 w-3" aria-hidden="true" />
                  <span>{dayLabel}</span>
                </span>
              )}
              {(timing.label || timing.approx) && (
                <span className="bg-navy-950/90 inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white">
                  <TimingIcon
                    className="text-gold-400 h-3 w-3 shrink-0"
                    aria-hidden="true"
                  />
                  {timing.label && <span>{timing.label}</span>}
                  {timing.label && timing.approx && (
                    <span className="text-white/40">·</span>
                  )}
                  {timing.approx && (
                    <span dir="ltr" className="tabular-nums">
                      {timing.approx}
                    </span>
                  )}
                </span>
              )}
            </div>
            {series.status === 'Paused' && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                {t('paused')}
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-navy-950 relative overflow-hidden px-4 py-2.5 text-white">
          <GeometricPatternBg
            pattern="octagram"
            opacity={0.06}
            fade="radial"
            className="text-gold-400"
          />
          <GeometricBorderBand
            variant="diamonds"
            height={3}
            className="text-gold-400/35 absolute inset-x-0 bottom-0"
          />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {dayLabel && (
                <span className="border-gold-400/35 bg-gold-500/15 text-gold-400 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold">
                  <Calendar className="h-3 w-3" aria-hidden="true" />
                  <span>{dayLabel}</span>
                </span>
              )}
              {(timing.label || timing.approx) && (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  <TimingIcon
                    className="text-gold-400 h-3 w-3 shrink-0"
                    aria-hidden="true"
                  />
                  {timing.label && <span>{timing.label}</span>}
                  {timing.label && timing.approx && (
                    <span className="text-white/40">·</span>
                  )}
                  {timing.approx && (
                    <span dir="ltr" className="tabular-nums">
                      {timing.approx}
                    </span>
                  )}
                </span>
              )}
            </div>
            {series.status === 'Paused' && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                {t('paused')}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Editorial Body */}
      <div className="relative flex flex-1 flex-col justify-between gap-3 p-4">
        <CornerFiligree
          corners="diagonal"
          variant="geometric"
          size={16}
          className="text-gold-500/20 group-hover:text-gold-500/45 transition"
        />

        <div className="relative z-10 space-y-1.5">
          <h3 className="text-navy-950 text-base leading-snug font-extrabold">
            {title}
          </h3>

          {teacher && (
            <p className="text-navy-950/75 flex items-center gap-1.5 text-xs font-semibold">
              <User
                className="text-gold-600 h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span className="truncate">{teacher}</span>
            </p>
          )}
        </div>

        {/* Simple YouTube Button + Expandable Lecture Details Toggle */}
        {(series.playlistUrl || description) && (
          <div className="border-border-subtle/75 relative z-10 space-y-2.5 border-t pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {series.playlistUrl && (
                <a
                  href={series.playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-navy-950 hover:bg-navy-800 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-bold text-white shadow-xs transition"
                >
                  <YoutubeIcon className="text-gold-400 h-4 w-4" />
                  <span>{t('watchPlaylist')}</span>
                  <ExternalLink
                    className="h-3 w-3 opacity-80"
                    aria-hidden="true"
                  />
                </a>
              )}
              {description && (
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpanded((prev) => !prev)}
                  className="border-border-subtle bg-surface text-navy-950 hover:border-navy-950/35 hover:bg-gold-100/50 inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition"
                >
                  <span>{expanded ? t('hideDetails') : t('showDetails')}</span>
                  <ChevronDown
                    className={cn(
                      'text-gold-600 h-3.5 w-3.5 transition-transform duration-200',
                      expanded && 'rotate-180',
                    )}
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>

            {expanded && description && (
              <div className="animate-fade-in border-gold-500/25 bg-surface text-navy-950/85 rounded-xl border p-3.5 text-xs leading-relaxed whitespace-pre-line">
                {description}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
