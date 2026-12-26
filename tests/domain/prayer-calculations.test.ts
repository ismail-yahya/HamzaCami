import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addMinutesToHHmm,
  buildDailyPrayerSummary,
  computeAfterMaghribLectureTime,
} from '@/services/domain/prayer-calculations';

describe('prayer-calculations', () => {
  it('adds minute offsets safely including midnight wraparound', () => {
    assert.equal(addMinutesToHHmm('05:15', 30), '05:45');
    assert.equal(addMinutesToHHmm('23:50', 20), '00:10');
  });

  it('computes daily prayer summary with null iqama for sunrise', () => {
    const summary = buildDailyPrayerSummary(
      {
        fajr: '05:00',
        sunrise: '06:30',
        dhuhr: '13:00',
        asr: '16:30',
        maghrib: '19:30',
        isha: '21:00',
      },
      {
        fajrIqamaOffset: 30,
        dhuhrIqamaOffset: 10,
        asrIqamaOffset: 10,
        maghribIqamaOffset: 10,
        ishaIqamaOffset: 10,
      },
    );

    const sunrise = summary.find((item) => item.key === 'sunrise');
    const fajr = summary.find((item) => item.key === 'fajr');
    assert.equal(sunrise?.iqamaTime, null);
    assert.equal(fajr?.iqamaTime, '05:30');
  });

  it('computes After-Maghrib lecture time rounded to nearest 5 minutes', () => {
    assert.equal(computeAfterMaghribLectureTime('17:43', 10), '18:05');
  });
});
