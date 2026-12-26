import {
  EVENT_ARCHIVE_OFFSET_MS,
  ISTANBUL_TIME_ZONE,
} from '@/services/domain/event-lifecycle';
import {
  resolveLocaleText,
  type LocalizedString,
  type SupportedLocale,
} from '@/services/domain/locale-fallback';

const MOSQUE_LOCATION =
  'Ziya Gökalp, Karacaoğlan Sk No:12, 34100 Başakşehir/İstanbul';

/** Minimal event shape required to generate an `.ics` calendar file. */
export interface IcsEventInput {
  id: string;
  title: LocalizedString;
  speakerName: LocalizedString;
  shortNote: LocalizedString;
  startsAtEpoch: number;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function formatIstanbulIcsDate(epochMs: number): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: ISTANBUL_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(new Date(epochMs));

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? '00';

  return `${get('year')}${get('month')}${get('day')}T${get('hour')}${get('minute')}${get('second')}`;
}

/**
 * Generates an RFC 5545 `.ics` calendar payload anchored to `Europe/Istanbul`.
 */
export function generateEventIcs(
  event: IcsEventInput,
  locale: SupportedLocale,
): string {
  const summary = escapeIcsText(resolveLocaleText(event.title, locale));
  const speaker = resolveLocaleText(event.speakerName, locale);
  const note = resolveLocaleText(event.shortNote, locale);
  const description = escapeIcsText(speaker ? `${speaker} — ${note}` : note);
  const dtStart = formatIstanbulIcsDate(event.startsAtEpoch);
  const dtEnd = formatIstanbulIcsDate(
    event.startsAtEpoch + EVENT_ARCHIVE_OFFSET_MS,
  );
  const dtStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Hamza Cami//Events//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}@hamzacami.com`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;TZID=${ISTANBUL_TIME_ZONE}:${dtStart}`,
    `DTEND;TZID=${ISTANBUL_TIME_ZONE}:${dtEnd}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${escapeIcsText(MOSQUE_LOCATION)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
