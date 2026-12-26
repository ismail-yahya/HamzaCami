'use client';

import { useState } from 'react';
import type { LectureSeries } from '@/db/repositories/series-repo';
import {
  resolveLocaleText,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';

/**
 * Ongoing lecture series card with expandable speaker/description disclosure.
 */
export function SeriesCard({
  series,
  locale,
}: {
  series: LectureSeries;
  locale: SupportedLocale;
}) {
  const [expanded, setExpanded] = useState(false);
  const title = resolveLocaleText(series.title, locale);
  const teacher = resolveLocaleText(series.teacherName, locale);
  const description = resolveLocaleText(series.description, locale);

  const toggleLabel =
    locale === 'ar'
      ? expanded
        ? 'إخفاء التفاصيل'
        : 'عرض التفاصيل'
      : locale === 'tr'
        ? expanded
          ? 'Detayları Gizle'
          : 'Detayları Göster'
        : expanded
          ? 'Hide Details'
          : 'About This Series';

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-white text-start shadow-xs">
      {series.coverImage && (
        <img
          src={
            series.coverImage.startsWith('/') ||
            series.coverImage.startsWith('http')
              ? series.coverImage
              : `/api/uploads/${series.coverImage}`
          }
          alt={title}
          className="h-44 w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-navy-950">{title}</h3>
          {series.status === 'Paused' && (
            <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
              {locale === 'ar'
                ? 'متوقف'
                : locale === 'tr'
                  ? 'Ara verildi'
                  : 'Paused'}
            </span>
          )}
        </div>
        {teacher && (
          <p className="text-sm font-medium text-gold-600">{teacher}</p>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="text-xs font-semibold text-navy-900 underline underline-offset-2"
          >
            {toggleLabel}
          </button>
          {series.playlistUrl && (
            <a
              href={series.playlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-gold-600 hover:underline"
            >
              {locale === 'ar'
                ? 'قائمة التشغيل'
                : locale === 'tr'
                  ? 'Oynatma Listesi'
                  : 'Watch Playlist'}
            </a>
          )}
        </div>
        {expanded && description && (
          <p className="mt-2 rounded-lg bg-surface p-3 text-sm leading-relaxed text-navy-800/85">
            {description}
          </p>
        )}
      </div>
    </article>
  );
}
