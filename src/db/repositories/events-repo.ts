import crypto from 'node:crypto';
import { and, asc, desc, eq, gte, lt } from 'drizzle-orm';
import { getDb } from '@/db';
import { getDefaultGuestEvents } from '@/db/default-data';
import { guestEvents, type GuestEventRow } from '@/db/schema';
import { NotFoundError } from '@/lib/errors';
import { getArchiveCutoffEpoch } from '@/services/domain/event-lifecycle';
import type { LocalizedString } from '@/services/domain/locale-fallback';

/** Domain representation of a Guest Event. */
export interface GuestEvent {
  id: string;
  title: LocalizedString;
  speakerName: LocalizedString;
  shortNote: LocalizedString;
  speakerImage: string | null;
  startsAtIso: string;
  startsAtEpoch: number;
  recordedVideoUrl: string | null;
  isPublished: boolean;
  createdAt: number;
  updatedAt: number;
}

/** Input payload for creating a Guest Event. */
export interface CreateGuestEventInput {
  title: LocalizedString;
  speakerName: LocalizedString;
  shortNote: LocalizedString;
  speakerImage?: string | null;
  startsAtIso: string;
  startsAtEpoch: number;
  recordedVideoUrl?: string | null;
  isPublished?: boolean;
}

/** Input payload for updating a Guest Event. */
export interface UpdateGuestEventInput {
  title?: LocalizedString;
  speakerName?: LocalizedString;
  shortNote?: LocalizedString;
  speakerImage?: string | null;
  startsAtIso?: string;
  startsAtEpoch?: number;
  recordedVideoUrl?: string | null;
  isPublished?: boolean;
}

function mapRow(row: GuestEventRow): GuestEvent {
  return {
    id: row.id,
    title: JSON.parse(row.titleJson) as LocalizedString,
    speakerName: JSON.parse(row.speakerNameJson) as LocalizedString,
    shortNote: JSON.parse(row.shortNoteJson) as LocalizedString,
    speakerImage: row.speakerImage,
    startsAtIso: row.startsAtIso,
    startsAtEpoch: row.startsAtEpoch,
    recordedVideoUrl: row.recordedVideoUrl,
    isPublished: row.isPublished,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

function mapDefaultEvents(nowMs: number): GuestEvent[] {
  return getDefaultGuestEvents(nowMs).map((item, idx) => ({
    id: `default-event-${idx + 1}`,
    title: item.title,
    speakerName: item.speakerName,
    shortNote: item.shortNote,
    speakerImage: item.speakerImage ?? null,
    startsAtIso: item.startsAtIso,
    startsAtEpoch: item.startsAtEpoch,
    recordedVideoUrl: item.recordedVideoUrl ?? null,
    isPublished: item.isPublished ?? true,
    createdAt: nowMs,
    updatedAt: nowMs,
  }));
}

/** Returns published upcoming events ordered by earliest start time. */
export function findUpcomingPublished(nowMs = Date.now()): GuestEvent[] {
  const cutoff = getArchiveCutoffEpoch(nowMs);
  try {
    const rows = getDb()
      .select()
      .from(guestEvents)
      .where(
        and(
          eq(guestEvents.isPublished, true),
          gte(guestEvents.startsAtEpoch, cutoff),
        ),
      )
      .orderBy(asc(guestEvents.startsAtEpoch))
      .all();
    if (rows.length > 0) {
      return rows.map(mapRow);
    }
  } catch {
    // Fallback below
  }
  return mapDefaultEvents(nowMs)
    .filter((e) => e.isPublished && e.startsAtEpoch >= cutoff)
    .sort((a, b) => a.startsAtEpoch - b.startsAtEpoch);
}

/** Returns published archived events ordered newest first. */
export function findArchivedPublished(nowMs = Date.now()): GuestEvent[] {
  const cutoff = getArchiveCutoffEpoch(nowMs);
  try {
    const rows = getDb()
      .select()
      .from(guestEvents)
      .where(
        and(
          eq(guestEvents.isPublished, true),
          lt(guestEvents.startsAtEpoch, cutoff),
        ),
      )
      .orderBy(desc(guestEvents.startsAtEpoch))
      .all();
    if (rows.length > 0) {
      return rows.map(mapRow);
    }
  } catch {
    // Fallback below
  }
  return mapDefaultEvents(nowMs)
    .filter((e) => e.isPublished && e.startsAtEpoch < cutoff)
    .sort((a, b) => b.startsAtEpoch - a.startsAtEpoch);
}

/** Returns all guest events ordered newest first. */
export function findAll(): GuestEvent[] {
  const rows = getDb()
    .select()
    .from(guestEvents)
    .orderBy(desc(guestEvents.startsAtEpoch))
    .all();
  return rows.map(mapRow);
}

/** Finds a single guest event by ID or returns `null`. */
export function findById(id: string): GuestEvent | null {
  const row = getDb()
    .select()
    .from(guestEvents)
    .where(eq(guestEvents.id, id))
    .get();
  return row ? mapRow(row) : null;
}

/** Creates a new guest event. */
export function create(input: CreateGuestEventInput): GuestEvent {
  const now = Date.now();
  const id = crypto.randomUUID();
  const row = getDb()
    .insert(guestEvents)
    .values({
      id,
      titleJson: JSON.stringify(input.title),
      speakerNameJson: JSON.stringify(input.speakerName),
      shortNoteJson: JSON.stringify(input.shortNote),
      speakerImage: input.speakerImage ?? null,
      startsAtIso: input.startsAtIso,
      startsAtEpoch: input.startsAtEpoch,
      recordedVideoUrl: input.recordedVideoUrl ?? null,
      isPublished: input.isPublished ?? false,
      createdAt: now,
      updatedAt: now,
    })
    .returning()
    .get();
  return mapRow(row);
}

/** Updates an existing guest event, throwing `NotFoundError` if missing. */
export function update(id: string, input: UpdateGuestEventInput): GuestEvent {
  const existing = findById(id);
  if (!existing) {
    throw new NotFoundError(`Guest event "${id}" not found`);
  }

  const row = getDb()
    .update(guestEvents)
    .set({
      titleJson:
        input.title !== undefined
          ? JSON.stringify(input.title)
          : JSON.stringify(existing.title),
      speakerNameJson:
        input.speakerName !== undefined
          ? JSON.stringify(input.speakerName)
          : JSON.stringify(existing.speakerName),
      shortNoteJson:
        input.shortNote !== undefined
          ? JSON.stringify(input.shortNote)
          : JSON.stringify(existing.shortNote),
      speakerImage:
        input.speakerImage !== undefined
          ? input.speakerImage
          : existing.speakerImage,
      startsAtIso: input.startsAtIso ?? existing.startsAtIso,
      startsAtEpoch: input.startsAtEpoch ?? existing.startsAtEpoch,
      recordedVideoUrl:
        input.recordedVideoUrl !== undefined
          ? input.recordedVideoUrl
          : existing.recordedVideoUrl,
      isPublished: input.isPublished ?? existing.isPublished,
      updatedAt: Date.now(),
    })
    .where(eq(guestEvents.id, id))
    .returning()
    .get();

  if (!row) {
    throw new NotFoundError(`Guest event "${id}" not found`);
  }
  return mapRow(row);
}

/** Deletes a guest event by ID, throwing `NotFoundError` if missing. */
export function deleteById(id: string): GuestEvent {
  const existing = findById(id);
  if (!existing) {
    throw new NotFoundError(`Guest event "${id}" not found`);
  }
  getDb().delete(guestEvents).where(eq(guestEvents.id, id)).run();
  return existing;
}
