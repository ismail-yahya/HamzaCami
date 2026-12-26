import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EVENT_ARCHIVE_OFFSET_MS,
  formatIstanbulDateTime,
  isEventUpcoming,
  selectNearestUpcomingEvent,
} from '@/services/domain/event-lifecycle';

describe('event-lifecycle', () => {
  const nowMs = Date.parse('2026-06-01T15:00:00Z');

  it('classifies events at now - 1h59m as Upcoming and now - 2h01m as Archived', () => {
    const justBeforeArchive = nowMs - (EVENT_ARCHIVE_OFFSET_MS - 60_000);
    const justAfterArchive = nowMs - (EVENT_ARCHIVE_OFFSET_MS + 60_000);

    assert.equal(isEventUpcoming(justBeforeArchive, nowMs), true);
    assert.equal(isEventUpcoming(justAfterArchive, nowMs), false);
  });

  it('selects the single nearest upcoming event ignoring archived events', () => {
    const events = [
      { id: 'archived', startsAtEpoch: nowMs - EVENT_ARCHIVE_OFFSET_MS - 10_000 },
      { id: 'later', startsAtEpoch: nowMs + 7_200_000 },
      { id: 'nearest', startsAtEpoch: nowMs + 3_600_000 },
    ];

    const nearest = selectNearestUpcomingEvent(events, nowMs);
    assert.equal(nearest?.id, 'nearest');
  });

  it('formats Istanbul time consistently regardless of host timezone', () => {
    const formatted = formatIstanbulDateTime('2026-06-01T15:00:00Z', 'en');
    assert.match(formatted, /18:00/);
  });
});
