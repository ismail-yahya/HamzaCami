import {
  DEFAULT_GUEST_SCHOLARS,
  DEFAULT_LECTURE_SERIES,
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
    const futureMs = Date.now() + 7 * 24 * 60 * 60 * 1000;
    const pastMs = Date.now() - 10 * 24 * 60 * 60 * 1000;

    eventsRepo.create({
      title: {
        ar: 'سكرات الموت وحسن الخاتمة',
        tr: 'Ölüm Anı ve Güzel Son',
        en: 'Moments of Passing & a Good Ending',
      },
      speakerName: {
        ar: 'د. أحمد شاكر',
        tr: 'Dr. Ahmed Şakir',
        en: 'Dr. Ahmad Shaker',
      },
      shortNote: {
        ar: 'محاضرة خاصة في جامع حمزة بباشاك شهير.',
        tr: 'Başakşehir Hamza Camii özel konferansı.',
        en: 'Special lecture hosted at Hamza Mosque, Başakşehir.',
      },
      startsAtIso: new Date(futureMs).toISOString(),
      startsAtEpoch: futureMs,
      isPublished: true,
    });

    eventsRepo.create({
      title: {
        ar: 'أمسية قرآنية سابقة',
        tr: 'Geçmiş Kur’an Akşamı',
        en: 'Past Quran Evening',
      },
      speakerName: {
        ar: 'ضيف المسجد',
        tr: 'Misafir Hoca',
        en: 'Visiting Scholar',
      },
      shortNote: {
        ar: 'فعالية مؤرشفة تلقائياً.',
        tr: 'Otomatik arşivlenmiş etkinlik.',
        en: 'Automatically archived past event.',
      },
      startsAtIso: new Date(pastMs).toISOString(),
      startsAtEpoch: pastMs,
      isPublished: true,
    });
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
