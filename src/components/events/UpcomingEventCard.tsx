import { Calendar, Clock, Sparkles, User } from 'lucide-react';
import {
  CornerFiligree,
  GeometricBorderBand,
  GeometricPatternBg,
  OrnamentHalo,
} from '@/components/ui/ornaments';
import type { GuestEvent } from '@/db/repositories/events-repo';
import { formatIstanbulDateTime } from '@/services/domain/event-lifecycle';
import {
  resolveLocaleText,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';

/**
 * Upcoming Guest Event card styled as a split ticket/editorial invitation
 * matching Hamza Mosque's ivory/navy/gold identity and concentric medallion motif.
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
      ? 'استضافة خاصة قادمة — قريباً في جامع حمزة'
      : locale === 'tr'
        ? 'Yaklaşan Özel Konuk — Hamza Camii'
        : 'Upcoming Special Guest — Hamza Mosque';

  return (
    <article className="border-gold-500/45 relative overflow-hidden rounded-3xl border bg-white text-start shadow-[0_20px_50px_-20px_rgba(10,22,40,0.16)]">
      <GeometricBorderBand
        variant="diamonds"
        height={6}
        className="text-gold-500/40"
      />
      <GeometricPatternBg
        pattern="octagram"
        opacity={0.03}
        fade="radial"
        className="text-gold-600"
      />
      <CornerFiligree
        corners="all"
        variant="geometric"
        size={28}
        className="text-gold-500/35"
      />

      <div className="relative z-10 flex flex-col gap-6 p-5 sm:p-7 md:flex-row md:items-stretch">
        {/* Royal Navy Medallion Ticket Panel */}
        <div className="bg-navy-950 relative flex flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl p-6 text-center text-white md:w-64 md:shrink-0">
          <GeometricPatternBg
            pattern="mashrabiya"
            opacity={0.06}
            fade="radial"
            className="text-gold-400"
          />
          <div
            aria-hidden="true"
            className="bg-gold-500/15 pointer-events-none absolute h-32 w-32 rounded-full blur-xl"
          />

          <div className="relative z-10">
            <OrnamentHalo
              size={156}
              innerScale={0.86}
              className="text-gold-400/65"
            >
              {event.speakerImage ? (
                <div className="ring-gold-400/70 h-28 w-28 rounded-full bg-white p-1 shadow-xl ring-1">
                  <img
                    src={`/api/uploads/${event.speakerImage}`}
                    alt={speaker || title}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
              ) : (
                <div className="border-gold-400/50 bg-navy-900/90 text-gold-400 flex h-24 w-24 items-center justify-center rounded-full border shadow-lg">
                  <Calendar className="h-9 w-9" aria-hidden="true" />
                </div>
              )}
            </OrnamentHalo>
          </div>

          <p className="border-gold-400/35 bg-gold-500/15 text-gold-400 relative z-10 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{dateLabel} (TRT)</span>
          </p>
        </div>

        {/* Editorial Details Column */}
        <div className="flex flex-1 flex-col justify-center space-y-3 py-1">
          <span className="border-gold-500/35 bg-gold-100/80 text-navy-950 inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold">
            <span className="bg-gold-500 h-2 w-2 rounded-full motion-safe:animate-pulse" />
            <Sparkles
              className="text-gold-600 h-3.5 w-3.5"
              aria-hidden="true"
            />
            <span>{badgeLabel}</span>
          </span>

          <h3 className="text-navy-950 text-2xl leading-snug font-black tracking-tight sm:text-3xl">
            {title}
          </h3>

          {speaker && (
            <p className="text-gold-600 inline-flex items-center gap-2 text-sm font-bold sm:text-base">
              <span className="bg-gold-100 text-gold-600 inline-flex h-7 w-7 items-center justify-center rounded-full">
                <User className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{speaker}</span>
            </p>
          )}

          {note && (
            <p className="text-navy-950/75 max-w-2xl text-sm leading-relaxed sm:text-base">
              {note}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
