import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { generateEventIcs } from '@/services/domain/ics-generator';

describe('generateEventIcs', () => {
  it('generates RFC 5545 VCALENDAR with Europe/Istanbul TZID and escaped text', () => {
    const ics = generateEventIcs(
      {
        id: 'evt-1',
        title: { ar: 'محاضرة، خاصة; مهمة' },
        speakerName: { ar: 'الشيخ أحمد' },
        shortNote: { ar: 'السطر الأول\nالسطر الثاني' },
        startsAtEpoch: Date.parse('2026-06-15T16:00:00Z'),
      },
      'en',
    );

    assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
    assert.ok(ics.includes('DTSTART;TZID=Europe/Istanbul:20260615T190000\r\n'));
    assert.ok(ics.includes('DTEND;TZID=Europe/Istanbul:20260615T210000\r\n'));
    assert.ok(ics.includes('SUMMARY:محاضرة\\, خاصة\\; مهمة\r\n'));
    assert.ok(ics.includes('السطر الأول\\nالسطر الثاني'));
    assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
  });
});
