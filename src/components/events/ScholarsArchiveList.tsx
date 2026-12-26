import { Award, Calendar, ExternalLink, PlayCircle, User } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import {
  CornerFiligree,
  OrnamentHalo,
  StarBadge,
} from '@/components/ui/ornaments';
import type { GuestEvent } from '@/db/repositories/events-repo';
import { formatIstanbulDateTime } from '@/services/domain/event-lifecycle';
import {
  resolveLocaleText,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';

/**
 * Visiting scholars archive list displaying published events older than 2 hours past start.
 */
export async function ScholarsArchiveList({
  events,
  locale,
}: {
  events: GuestEvent[];
  locale: SupportedLocale;
}) {
  if (events.length === 0) {
    return null;
  }

  const t = await getTranslations({ locale, namespace: 'programs.archive' });

  return (
    <section id="archive" className="scroll-mt-28 space-y-6 text-start">
      <div className="flex items-start gap-3.5">
        <StarBadge
          size={44}
          variant="double-ring"
          className="text-gold-500 mt-0.5"
          contentClassName="text-navy-950"
        >
          <Award className="h-4 w-4" aria-hidden="true" />
        </StarBadge>
        <div>
          <h2 className="text-navy-950 text-2xl font-black tracking-tight sm:text-3xl">
            {t('title')}
          </h2>
          <p className="text-navy-950/70 mt-1 max-w-2xl text-sm">
            {t('subtitle')}
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {events.map((event) => {
          const title = resolveLocaleText(event.title, locale);
          const speaker = resolveLocaleText(event.speakerName, locale);
          const shortNote = resolveLocaleText(event.shortNote, locale);

          return (
            <article
              key={event.id}
              className="group border-border-subtle hover:border-gold-500/60 relative flex flex-col justify-between gap-4 overflow-hidden rounded-3xl border bg-white p-5 shadow-[0_10px_30px_-15px_rgba(10,22,40,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(10,22,40,0.16)] sm:p-6"
            >
              <CornerFiligree
                corners="diagonal"
                variant="geometric"
                size={20}
                className="text-gold-500/25 group-hover:text-gold-500/50 transition"
              />

              <div className="relative z-10 flex items-start gap-4">
                <OrnamentHalo
                  size={76}
                  innerScale={0.84}
                  className="text-gold-500/65"
                >
                  {event.speakerImage ? (
                    <img
                      src={`/api/uploads/${event.speakerImage}`}
                      alt={speaker || title}
                      className="h-14 w-14 rounded-full object-cover shadow-sm ring-2 ring-white"
                    />
                  ) : (
                    <div className="bg-navy-950 text-gold-400 flex h-14 w-14 items-center justify-center rounded-full shadow-sm">
                      <User className="h-6 w-6" aria-hidden="true" />
                    </div>
                  )}
                </OrnamentHalo>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <span className="border-border-subtle bg-surface text-navy-950/75 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold">
                    <Calendar
                      className="text-gold-600 h-3 w-3"
                      aria-hidden="true"
                    />
                    <span>
                      {formatIstanbulDateTime(event.startsAtEpoch, locale)}
                    </span>
                  </span>
                  <h3 className="text-navy-950 text-lg leading-snug font-extrabold">
                    {title}
                  </h3>
                  {speaker && (
                    <p className="text-navy-950/85 inline-flex items-center gap-1.5 text-sm font-bold">
                      <User
                        className="text-gold-600 h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{speaker}</span>
                    </p>
                  )}
                  {shortNote && (
                    <p className="text-navy-950/70 line-clamp-2 text-xs leading-relaxed">
                      {shortNote}
                    </p>
                  )}
                </div>
              </div>

              {event.recordedVideoUrl && (
                <div className="border-border-subtle/80 relative z-10 border-t pt-3.5">
                  <a
                    href={event.recordedVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-gold-500/40 bg-gold-100/60 text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-gold-400 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border px-5 text-xs font-bold transition"
                  >
                    <PlayCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t('watchRecording')}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
