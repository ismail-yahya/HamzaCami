import { NextRequest, NextResponse } from 'next/server';
import { getSettings } from '@/db/repositories/settings-repo';
import { handleApiError } from '@/lib/errors';
import { buildDailyPrayerSummary } from '@/services/domain/prayer-calculations';
import { getTodayPrayerSchedule } from '@/services/integrations/prayer-time-adapter';

/**
 * Returns today's Başakşehir prayer times, Hijri date, and calculated Iqama offsets.
 */
export async function GET(request: NextRequest) {
  try {
    const locale = request.nextUrl.searchParams.get('locale') ?? 'ar';
    const snapshot = await getTodayPrayerSchedule();
    if (!snapshot) {
      return NextResponse.json(
        { schedule: null, isStale: true },
        { status: 200 },
      );
    }

    const settings = getSettings();
    const prayers = buildDailyPrayerSummary(snapshot.adhanTimes, settings);

    return NextResponse.json(
      {
        gregorianDate: snapshot.gregorianDate,
        hijriDate:
          locale === 'ar' ? snapshot.hijriDateAr : snapshot.hijriDateEn,
        prayers,
        isStale: snapshot.isStale,
      },
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
