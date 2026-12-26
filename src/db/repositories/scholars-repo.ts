import crypto from 'node:crypto';
import { asc, eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { DEFAULT_GUEST_SCHOLARS } from '@/db/default-data';
import { guestScholars, type GuestScholarRow } from '@/db/schema';
import { NotFoundError } from '@/lib/errors';
import type { LocalizedString } from '@/services/domain/locale-fallback';

/** Domain representation of a Visiting Guest Scholar (name and photo only). */
export interface GuestScholar {
  id: string;
  name: LocalizedString;
  image: string | null;
  displayOrder: number;
  createdAt: number;
  updatedAt: number;
}

/** Input payload for creating a Visiting Guest Scholar. */
export interface CreateGuestScholarInput {
  name: LocalizedString;
  image?: string | null;
  displayOrder?: number;
}

/** Input payload for updating a Visiting Guest Scholar. */
export interface UpdateGuestScholarInput {
  name?: LocalizedString;
  image?: string | null;
  displayOrder?: number;
}

function mapRow(row: GuestScholarRow): GuestScholar {
  return {
    id: row.id,
    name: JSON.parse(row.nameJson) as LocalizedString,
    image: row.image,
    displayOrder: row.displayOrder,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

function getDefaultGuestScholars(): GuestScholar[] {
  const now = 0;
  return DEFAULT_GUEST_SCHOLARS.map((item, idx) => ({
    id: `default-scholar-${idx + 1}`,
    name: item.name,
    image: item.image ?? null,
    displayOrder: item.displayOrder ?? idx + 1,
    createdAt: now,
    updatedAt: now,
  }));
}

/** Returns all guest scholars ordered by `displayOrder`, then creation time. */
export function findAll(): GuestScholar[] {
  try {
    const rows = getDb()
      .select()
      .from(guestScholars)
      .orderBy(asc(guestScholars.displayOrder), asc(guestScholars.createdAt))
      .all();
    return rows.length > 0 ? rows.map(mapRow) : getDefaultGuestScholars();
  } catch {
    return getDefaultGuestScholars();
  }
}

/** Finds a single guest scholar by ID or returns `null`. */
export function findById(id: string): GuestScholar | null {
  const row = getDb()
    .select()
    .from(guestScholars)
    .where(eq(guestScholars.id, id))
    .get();
  return row ? mapRow(row) : null;
}

/** Creates a new guest scholar record. */
export function create(input: CreateGuestScholarInput): GuestScholar {
  const now = Date.now();
  const id = crypto.randomUUID();
  const row = getDb()
    .insert(guestScholars)
    .values({
      id,
      nameJson: JSON.stringify(input.name),
      image: input.image ?? null,
      displayOrder: input.displayOrder ?? 0,
      createdAt: now,
      updatedAt: now,
    })
    .returning()
    .get();
  return mapRow(row);
}

/** Updates an existing guest scholar, throwing `NotFoundError` if missing. */
export function update(
  id: string,
  input: UpdateGuestScholarInput,
): GuestScholar {
  const existing = findById(id);
  if (!existing) {
    throw new NotFoundError(`Guest scholar "${id}" not found`);
  }

  const row = getDb()
    .update(guestScholars)
    .set({
      nameJson:
        input.name !== undefined
          ? JSON.stringify(input.name)
          : JSON.stringify(existing.name),
      image: input.image !== undefined ? input.image : existing.image,
      displayOrder: input.displayOrder ?? existing.displayOrder,
      updatedAt: Date.now(),
    })
    .where(eq(guestScholars.id, id))
    .returning()
    .get();

  if (!row) {
    throw new NotFoundError(`Guest scholar "${id}" not found`);
  }
  return mapRow(row);
}

/** Deletes a guest scholar by ID, throwing `NotFoundError` if missing. */
export function deleteById(id: string): GuestScholar {
  const existing = findById(id);
  if (!existing) {
    throw new NotFoundError(`Guest scholar "${id}" not found`);
  }
  getDb().delete(guestScholars).where(eq(guestScholars.id, id)).run();
  return existing;
}
