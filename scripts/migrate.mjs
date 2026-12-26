import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

function log(level, message, meta = {}) {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    component: 'db-migrate',
    message,
    ...meta,
  };
  process.stdout.write(`${JSON.stringify(entry)}\n`);
}

/**
 * Applies pending Drizzle SQLite migrations using only Node built-ins and
 * `better-sqlite3`, then idempotently seeds singleton `site_settings` (`id = 1`).
 */
function runMigrationsAndSeed() {
  const databasePath = process.env.DATABASE_PATH || './data/hamza.db';
  const migrationsFolder = path.resolve(process.cwd(), 'drizzle');
  const journalPath = path.join(migrationsFolder, 'meta', '_journal.json');

  if (!fs.existsSync(journalPath)) {
    throw new Error(`Migration journal not found: ${journalPath}`);
  }

  fs.mkdirSync(path.dirname(databasePath), { recursive: true });

  const sqlite = new Database(databasePath);
  try {
    sqlite.pragma('journal_mode = WAL');
    sqlite.pragma('synchronous = NORMAL');
    sqlite.pragma('busy_timeout = 5000');
    sqlite.pragma('foreign_keys = ON');

    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS "__drizzle_migrations" (
        id SERIAL PRIMARY KEY,
        hash text NOT NULL,
        created_at numeric
      )
    `);

    const lastDbMigration = sqlite
      .prepare(
        'SELECT id, hash, created_at FROM "__drizzle_migrations" ORDER BY created_at DESC LIMIT 1',
      )
      .get();

    const journal = JSON.parse(fs.readFileSync(journalPath, 'utf-8'));
    let appliedCount = 0;

    const applyPending = sqlite.transaction(() => {
      for (const entry of journal.entries) {
        if (
          !lastDbMigration ||
          Number(lastDbMigration.created_at) < entry.when
        ) {
          const migrationPath = path.join(migrationsFolder, `${entry.tag}.sql`);
          const query = fs.readFileSync(migrationPath, 'utf-8');
          const hash = crypto.createHash('sha256').update(query).digest('hex');
          const statements = query
            .split('--> statement-breakpoint')
            .map((stmt) => stmt.trim())
            .filter((stmt) => stmt.length > 0);

          for (const stmt of statements) {
            sqlite.exec(stmt);
          }

          sqlite
            .prepare(
              'INSERT INTO "__drizzle_migrations" ("hash", "created_at") VALUES (?, ?)',
            )
            .run(hash, entry.when);
          appliedCount += 1;
        }
      }
    });

    applyPending();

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

    log('info', 'Migrations applied and site_settings seeded', {
      databasePath,
      appliedCount,
    });
  } finally {
    sqlite.close();
  }
}

runMigrationsAndSeed();
