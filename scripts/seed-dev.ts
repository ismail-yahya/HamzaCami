import {
  DEFAULT_GUEST_SCHOLARS,
  DEFAULT_LECTURE_SERIES,
  getDefaultGuestEvents,
} from '@/db/default-data';
import { runMigrationsAndSeed } from '@/db/migrate';
import * as eventsRepo from '@/db/repositories/events-repo';
import * as scholarsRepo from '@/db/repositories/scholars-repo';
import * as seriesRepo from '@/db/repositories/series-repo';

/**
 * Idempotent development seed script populating sample Hamza Mosque series and events.
 */
function main(): void {
  runMigrationsAndSeed();

  const existingSeries = seriesRepo.findAll();
  if (existingSeries.length === 0) {
    for (const sample of DEFAULT_LECTURE_SERIES) {
      seriesRepo.create(sample);
    }
  }

  const existingEvents = eventsRepo.findAll();
  if (existingEvents.length === 0) {
    for (const event of getDefaultGuestEvents()) {
      eventsRepo.create(event);
    }
  }

  const existingScholars = scholarsRepo.findAll();
  if (existingScholars.length === 0) {
    for (const scholar of DEFAULT_GUEST_SCHOLARS) {
      scholarsRepo.create(scholar);
    }
  }

  process.stdout.write('Development seed completed.\n');
}

main();
