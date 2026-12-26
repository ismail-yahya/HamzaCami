import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { drizzle, type BetterSQLite3Database } from 'drizzle-orm/better-sqlite3';
import { getEnv } from '@/lib/env';
import { logger } from '@/lib/logger';

let sqliteInstance: Database.Database | null = null;
let dbInstance: BetterSQLite3Database | null = null;
let shutdownHookRegistered = false;

/**
 * Returns the singleton `better-sqlite3` client configured for WAL mode.
 */
export function getSqliteClient(): Database.Database {
  if (sqliteInstance) {
    return sqliteInstance;
  }

  const databasePath = getEnv().DATABASE_PATH;
  const dir = path.dirname(databasePath);
  fs.mkdirSync(dir, { recursive: true });

  const client = new Database(databasePath);
  client.pragma('journal_mode = WAL');
  client.pragma('synchronous = NORMAL');
  client.pragma('busy_timeout = 5000');
  client.pragma('foreign_keys = ON');

  sqliteInstance = client;

  if (!shutdownHookRegistered) {
    shutdownHookRegistered = true;
    process.once('SIGTERM', () => {
      closeDb();
    });
  }

  logger.info('db', 'SQLite connection initialized in WAL mode', {
    databasePath,
  });
  return sqliteInstance;
}

/**
 * Returns the singleton Drizzle ORM database instance.
 */
export function getDb(): BetterSQLite3Database {
  if (!dbInstance) {
    dbInstance = drizzle(getSqliteClient());
  }
  return dbInstance;
}

/**
 * Closes the singleton SQLite connection if open.
 */
export function closeDb(): void {
  if (sqliteInstance) {
    sqliteInstance.close();
    sqliteInstance = null;
    dbInstance = null;
    logger.info('db', 'SQLite connection closed');
  }
}
