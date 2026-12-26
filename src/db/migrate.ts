import path from 'node:path';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import { getDb, getSqliteClient } from '@/db';
import { logger } from '@/lib/logger';

/**
 * Applies pending Drizzle SQLite migrations and idempotently seeds singleton `site_settings` (`id = 1`).
 */
export function runMigrationsAndSeed(): void {
  const db = getDb();
  const migrationsFolder = path.resolve(process.cwd(), 'drizzle');

  migrate(db, { migrationsFolder });

  const sqlite = getSqliteClient();
  const now = Date.now();
  sqlite
    .prepare(
      `INSERT OR IGNORE INTO site_settings (
        id,
        fajr_iqama_offset,
        dhuhr_iqama_offset,
        asr_iqama_offset,
        maghrib_iqama_offset,
        isha_iqama_offset,
        phone_number,
        whatsapp_url,
        email,
        social_links_json,
        impact_stats_json,
        updated_at
      ) VALUES (1, 30, 10, 10, 10, 10, '', '', '', '{}', '{}', ?)`,
    )
    .run(now);

  logger.info('db-migrate', 'Migrations applied and site_settings seeded');
}

if (
  typeof process !== 'undefined' &&
  process.argv[1] &&
  path.resolve(process.argv[1]).endsWith(path.join('db', 'migrate.ts'))
) {
  runMigrationsAndSeed();
}
