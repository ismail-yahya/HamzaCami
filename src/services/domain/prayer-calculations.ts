/** Daily prayer adhan times in `HH:mm` Istanbul local time. */
export interface AdhanTimes {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
}

/** Iqama offset configuration in minutes. */
export interface IqamaOffsets {
  fajrIqamaOffset: number;
  dhuhrIqamaOffset: number;
  asrIqamaOffset: number;
  maghribIqamaOffset: number;
  ishaIqamaOffset: number;
}

/** Computed prayer row with adhan and optional iqama time. */
export interface PrayerScheduleItem {
  key: keyof AdhanTimes;
  adhanTime: string;
  iqamaTime: string | null;
}

function parseHHmm(timeHHmm: string): number {
  const parts = timeHHmm.split(':');
  const hours = Number(parts[0] ?? 0);
  const minutes = Number(parts[1] ?? 0);
  return hours * 60 + minutes;
}

function formatTotalMinutes(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

/**
 * Adds a minute offset to an `HH:mm` string, wrapping safely across midnight.
 */
export function addMinutesToHHmm(
  timeHHmm: string,
  offsetMinutes: number,
): string {
  return formatTotalMinutes(parseHHmm(timeHHmm) + offsetMinutes);
}

/**
 * Computes daily prayer summary with Iqama times (`sunrise` has `iqamaTime: null`).
 */
export function buildDailyPrayerSummary(
  adhanTimes: AdhanTimes,
  offsets: IqamaOffsets,
): PrayerScheduleItem[] {
  return [
    {
      key: 'fajr',
      adhanTime: adhanTimes.fajr,
      iqamaTime: addMinutesToHHmm(adhanTimes.fajr, offsets.fajrIqamaOffset),
    },
    {
      key: 'sunrise',
      adhanTime: adhanTimes.sunrise,
      iqamaTime: null,
    },
    {
      key: 'dhuhr',
      adhanTime: adhanTimes.dhuhr,
      iqamaTime: addMinutesToHHmm(adhanTimes.dhuhr, offsets.dhuhrIqamaOffset),
    },
    {
      key: 'asr',
      adhanTime: adhanTimes.asr,
      iqamaTime: addMinutesToHHmm(adhanTimes.asr, offsets.asrIqamaOffset),
    },
    {
      key: 'maghrib',
      adhanTime: adhanTimes.maghrib,
      iqamaTime: addMinutesToHHmm(
        adhanTimes.maghrib,
        offsets.maghribIqamaOffset,
      ),
    },
    {
      key: 'isha',
      adhanTime: adhanTimes.isha,
      iqamaTime: addMinutesToHHmm(adhanTimes.isha, offsets.ishaIqamaOffset),
    },
  ];
}

/**
 * Computes the approximate After-Prayer lecture time:
 * `prayerAdhan + prayerOffset + 10 min`, rounded to the nearest 5 minutes.
 */
export function computeAfterPrayerLectureTime(
  prayerAdhanHHmm: string,
  prayerOffsetMin: number,
): string {
  const rawMinutes = parseHHmm(prayerAdhanHHmm) + prayerOffsetMin + 10;
  const rounded = Math.round(rawMinutes / 5) * 5;
  return formatTotalMinutes(rounded);
}

/**
 * Computes the approximate After-Maghrib lecture time:
 * `maghribAdhan + maghribOffset + 10 min`, rounded to the nearest 5 minutes.
 */
export function computeAfterMaghribLectureTime(
  maghribAdhanHHmm: string,
  maghribOffsetMin: number,
): string {
  return computeAfterPrayerLectureTime(maghribAdhanHHmm, maghribOffsetMin);
}
