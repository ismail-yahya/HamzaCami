import { Calendar, CalendarPlus, Sparkles, User } from 'lucide-react';
import {
  ArchAccent,
  CornerFiligree,
  MihrabFrame,
} from '@/components/ui/ornaments';
import type { GuestEvent } from '@/db/repositories/events-repo';
import { formatIstanbulDateTime } from '@/services/domain/event-lifecycle';
import {
  resolveLocaleText,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';

/**
 * Gold-bordered Upcoming Guest Event card (Conference Invitation / Mihrab style)
 * with fallback localization and `.ics` download CTA.
 */
export function UpcomingEventCard({
  event,
  locale,
}: {
  event: GuestEvent;
  locale: SupportedLocale;
}) {
  const title = resolveLocaleText(event.title, locale);
  const speaker = resolveLocaleText(event.speakerName, locale);
  const note = resolveLocaleText(event.shortNote, locale);
  const dateLabel = formatIstanbulDateTime(event.startsAtEpoch, locale);

  const badgeLabel =
    locale === 'ar'
      ? 'فعالية قادمة'
      : locale === 'tr'
        ? 'Yaklaşan Etkinlik'
        : 'Upcoming Event';
  const icsLabel =
    locale === 'ar'
      ? 'إضافة إلى التقويم (.ics)'
      : locale === 'tr'
        ? 'Takvime Ekle (.ics)'
        : 'Add to Calendar (.ics)';

  return (
    <article className="relative overflow-hidden rounded-3xl border-2 border-gold-500/80 bg-white p-6 text-start shadow-md sm:p-8">
      <CornerFiligree
        corners="all"
        variant="geometric"
        size={34}
        className="text-gold-500/40"
      />
      <ArchAccent variant="crown" glow className="mb-4 text-gold-500" />

      <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center">
        {event.speakerImage && (
          <MihrabFrame
            variant="ottoman"
            className="h-32 w-28 shrink-0"
            accentClassName="text-gold-500/80"
          >
            <img
              src={`/api/uploads/${event.speakerImage}`}
              alt={speaker || title}
              className="h-full w-full object-cover"
            />
          </MihrabFrame>
        )}
        <div className="flex-1 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-navy-950">
            <Sparkles className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            <span>{badgeLabel}</span>
          </span>
          <h3 className="text-xl font-bold text-navy-950 sm:text-2xl">
            {title}
          </h3>
          {speaker && (
            <p className="flex items-center gap-2 text-sm font-semibold text-gold-600">
              <User className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{speaker}</span>
            </p>
          )}
          <p className="flex items-center gap-2 text-sm text-navy-800/85">
            <Calendar className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
            <span>{dateLabel} (TRT)</span>
          </p>
          {note && (
            <p className="text-sm leading-relaxed text-navy-800/85">{note}</p>
          )}
          <div className="pt-2">
            <a
              href={`/api/events/${event.id}/ics?locale=${locale}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-navy-950 px-5 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              <CalendarPlus className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <span>{icsLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
