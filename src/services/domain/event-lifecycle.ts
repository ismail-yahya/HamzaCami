/** Canonical mosque timezone identifier. */
export const ISTANBUL_TIME_ZONE = 'Europe/Istanbul';

/** Offset after event start time before archiving (2 hours in ms). */
export const EVENT_ARCHIVE_OFFSET_MS = 2 * 60 * 60 * 1000;

/**
 * Returns the epoch cutoff timestamp for separating upcoming vs archived events.
 */
export function getArchiveCutoffEpoch(nowMs = Date.now()): number {
  return nowMs - EVENT_ARCHIVE_OFFSET_MS;
}

/**
 * Returns `true` when an event is still considered upcoming (within 2h after start or in the future).
 */
export function isEventUpcoming(
  startsAtEpoch: number,
  nowMs = Date.now(),
): boolean {
  return startsAtEpoch >= getArchiveCutoffEpoch(nowMs);
}

/**
 * Selects the nearest upcoming event by earliest `startsAtEpoch`.
 */
export function selectNearestUpcomingEvent<T extends { startsAtEpoch: number }>(
  events: readonly T[],
  nowMs = Date.now(),
): T | null {
  const upcoming = events
    .filter((event) => isEventUpcoming(event.startsAtEpoch, nowMs))
    .sort((a, b) => a.startsAtEpoch - b.startsAtEpoch);
  return upcoming[0] ?? null;
}

/**
 * Formats an ISO string or epoch timestamp in `Europe/Istanbul` time for the given locale.
 */
export function formatIstanbulDateTime(
  isoOrEpoch: string | number,
  locale: 'ar' | 'tr' | 'en',
): string {
  const date = new Date(isoOrEpoch);
  const localeTag =
    locale === 'ar' ? 'ar-SA' : locale === 'tr' ? 'tr-TR' : 'en-GB';
  return new Intl.DateTimeFormat(localeTag, {
    timeZone: ISTANBUL_TIME_ZONE,
    dateStyle: 'medium',
    timeStyle: 'short',
    hour12: false,
  }).format(date);
}
