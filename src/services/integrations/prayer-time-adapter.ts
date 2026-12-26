import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { getEnv } from '@/lib/env';
import { logger } from '@/lib/logger';
import { ISTANBUL_TIME_ZONE } from '@/services/domain/event-lifecycle';
import type { AdhanTimes } from '@/services/domain/prayer-calculations';

const LATITUDE = 41.0932;
const LONGITUDE = 28.802;
const METHOD_DIYANET = 13;
const MEMORY_TTL_MS = 24 * 60 * 60 * 1000;

const AladhanEntrySchema = z.object({
  timings: z.object({
    Fajr: z.string(),
    Sunrise: z.string(),
    Dhuhr: z.string(),
    Asr: z.string(),
    Maghrib: z.string(),
    Isha: z.string(),
  }),
  date: z.object({
    readable: z.string(),
    gregorian: z.object({
      date: z.string(),
    }),
    hijri: z.object({
      date: z.string(),
      month: z.object({
        en: z.string(),
        ar: z.string().optional(),
      }),
      year: z.string(),
    }),
  }),
});

const AladhanResponseSchema = z.object({
  data: z.array(AladhanEntrySchema),
});

/** Daily prayer schedule snapshot anchored to Başakşehir, Istanbul. */
export interface DailyPrayerSnapshot {
  gregorianDate: string;
  hijriDateEn: string;
  hijriDateAr: string;
  adhanTimes: AdhanTimes;
  isStale: boolean;
}

interface CachePayload {
  fetchedAt: number;
  monthKey: string;
  entries: z.infer<typeof AladhanEntrySchema>[];
}

let memoryCache: CachePayload | null = null;

function stripTimeZoneSuffix(raw: string): string {
  return raw.split(' ')[0]?.trim() ?? raw.trim();
}

function getIstanbulDateParts(nowMs = Date.now()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: ISTANBUL_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(nowMs));

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? '01';
  const day = get('day');
  const month = get('month');
  const year = get('year');
  return {
    day,
    month,
    year,
    monthKey: `${year}-${month}`,
    gregorianKey: `${day}-${month}-${year}`,
  };
}

function mapEntryToSnapshot(
  entry: z.infer<typeof AladhanEntrySchema>,
  isStale: boolean,
): DailyPrayerSnapshot {
  return {
    gregorianDate: entry.date.gregorian.date,
    hijriDateEn: `${entry.date.hijri.date} (${entry.date.hijri.month.en} ${entry.date.hijri.year})`,
    hijriDateAr: `${entry.date.hijri.date} (${entry.date.hijri.month.ar ?? entry.date.hijri.month.en} ${entry.date.hijri.year})`,
    adhanTimes: {
      fajr: stripTimeZoneSuffix(entry.timings.Fajr),
      sunrise: stripTimeZoneSuffix(entry.timings.Sunrise),
      dhuhr: stripTimeZoneSuffix(entry.timings.Dhuhr),
      asr: stripTimeZoneSuffix(entry.timings.Asr),
      maghrib: stripTimeZoneSuffix(entry.timings.Maghrib),
      isha: stripTimeZoneSuffix(entry.timings.Isha),
    },
    isStale,
  };
}

function getCacheFilePath(): string {
  const cacheDir = path.resolve(getEnv().CACHE_DIR);
  fs.mkdirSync(cacheDir, { recursive: true });
  return path.join(cacheDir, 'prayer-schedule.json');
}

function readDiskCache(): CachePayload | null {
  try {
    const filePath = getCacheFilePath();
    if (!fs.existsSync(filePath)) {
      return null;
    }
    const raw = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as CachePayload;
    return Array.isArray(raw.entries) ? raw : null;
  } catch {
    return null;
  }
}

function writeDiskCache(payload: CachePayload): void {
  try {
    const filePath = getCacheFilePath();
    const tmpPath = `${filePath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(payload), 'utf-8');
    fs.renameSync(tmpPath, filePath);
  } catch {
    logger.warn('prayer-adapter', 'Failed to persist prayer cache snapshot');
  }
}

async function fetchMonthlyCalendar(
  year: string,
  month: string,
): Promise<z.infer<typeof AladhanEntrySchema>[]> {
  const url = `https://api.aladhan.com/v1/calendar/${year}/${month}?latitude=${LATITUDE}&longitude=${LONGITUDE}&method=${METHOD_DIYANET}`;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const json = (await response.json()) as unknown;
      const parsed = AladhanResponseSchema.parse(json);
      return parsed.data;
    } catch (error) {
      if (attempt === 1) {
        throw error;
      }
    }
  }
  return [];
}

/**
 * Fetches today's Başakşehir prayer schedule with 24h memory cache and disk fallback.
 */
export async function getTodayPrayerSchedule(
  nowMs = Date.now(),
): Promise<DailyPrayerSnapshot | null> {
  const { year, month, monthKey, gregorianKey } = getIstanbulDateParts(nowMs);

  if (
    memoryCache &&
    memoryCache.monthKey === monthKey &&
    nowMs - memoryCache.fetchedAt < MEMORY_TTL_MS
  ) {
    const match = memoryCache.entries.find(
      (entry) => entry.date.gregorian.date === gregorianKey,
    );
    if (match) {
      return mapEntryToSnapshot(match, false);
    }
  }

  try {
    const entries = await fetchMonthlyCalendar(year, month);
    const payload: CachePayload = { fetchedAt: nowMs, monthKey, entries };
    memoryCache = payload;
    writeDiskCache(payload);

    const match = entries.find(
      (entry) => entry.date.gregorian.date === gregorianKey,
    );
    if (match) {
      return mapEntryToSnapshot(match, false);
    }
  } catch {
    logger.warn(
      'prayer-adapter',
      'Upstream Aladhan fetch failed; falling back to disk cache',
    );
  }

  const diskCache = memoryCache ?? readDiskCache();
  if (!diskCache || diskCache.entries.length === 0) {
    return null;
  }

  const match =
    diskCache.entries.find(
      (entry) => entry.date.gregorian.date === gregorianKey,
    ) ?? diskCache.entries[0];
  return match ? mapEntryToSnapshot(match, true) : null;
}
