import type { GuestEvent } from '@/db/repositories/events-repo';
import { formatIstanbulDateTime } from '@/services/domain/event-lifecycle';
import {
  resolveLocaleText,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';

/**
 * Visiting scholars archive list displaying published events older than 2 hours past start.
 */
export function ScholarsArchiveList({
  events,
  locale,
}: {
  events: GuestEvent[];
  locale: SupportedLocale;
}) {
  if (events.length === 0) {
    return null;
  }

  const heading =
    locale === 'ar'
      ? 'أرشيف العلماء والفعاليات السابقة'
      : locale === 'tr'
        ? 'Misafir Alimler ve Geçmiş Etkinlikler Arşivi'
        : 'Visiting Scholars & Past Events Archive';
  const watchLabel =
    locale === 'ar'
      ? 'مشاهدة التسجيل'
      : locale === 'tr'
        ? 'Kaydı İzle'
        : 'Watch Recording';

  return (
    <section id="archive" className="space-y-4 text-start">
      <h2 className="text-2xl font-semibold text-navy-950">{heading}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {events.map((event) => (
          <article
            key={event.id}
            className="flex gap-4 rounded-xl border border-border-subtle bg-white p-4"
          >
            {event.speakerImage && (
              <img
                src={`/api/uploads/${event.speakerImage}`}
                alt={resolveLocaleText(event.speakerName, locale)}
                className="h-16 w-16 shrink-0 rounded-lg object-cover"
              />
            )}
            <div className="space-y-1">
              <h3 className="font-semibold text-navy-950">
                {resolveLocaleText(event.title, locale)}
              </h3>
              <p className="text-xs font-medium text-gold-600">
                {resolveLocaleText(event.speakerName, locale)}
              </p>
              <p className="text-xs text-navy-800/70">
                {formatIstanbulDateTime(event.startsAtEpoch, locale)}
              </p>
              {event.recordedVideoUrl && (
                <a
                  href={event.recordedVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block pt-1 text-xs font-semibold text-navy-900 underline"
                >
                  {watchLabel}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
