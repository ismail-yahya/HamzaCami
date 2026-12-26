import crypto from 'node:crypto';
import { asc, eq, ne } from 'drizzle-orm';
import { getDb } from '@/db';
import { DEFAULT_LECTURE_SERIES } from '@/db/default-data';
import { lectureSeries, type LectureSeriesRow } from '@/db/schema';
import { NotFoundError } from '@/lib/errors';
import type { LocalizedString } from '@/services/domain/locale-fallback';

/** Timing mode for a weekly lecture series. */
export type SeriesTimingMode = 'AfterMaghrib' | 'AfterIsha' | 'FixedTime';
/** Visibility status for a weekly lecture series. */
export type SeriesStatus = 'Active' | 'Paused' | 'Hidden';

/** Domain representation of a Lecture Series. */
export interface LectureSeries {
  id: string;
  title: LocalizedString;
  teacherName: LocalizedString;
  description: LocalizedString;
  coverImage: string | null;
  dayOfWeek: number;
  timingMode: SeriesTimingMode;
  fixedTime: string | null;
  playlistUrl: string | null;
  status: SeriesStatus;
  displayOrder: number;
  createdAt: number;
  updatedAt: number;
}

/** Input payload for creating a Lecture Series. */
export interface CreateLectureSeriesInput {
  title: LocalizedString;
  teacherName: LocalizedString;
  description: LocalizedString;
  coverImage?: string | null;
  dayOfWeek: number;
  timingMode: SeriesTimingMode;
  fixedTime?: string | null;
  playlistUrl?: string | null;
  status?: SeriesStatus;
  displayOrder?: number;
}

/** Input payload for updating a Lecture Series. */
export interface UpdateLectureSeriesInput {
  title?: LocalizedString;
  teacherName?: LocalizedString;
  description?: LocalizedString;
  coverImage?: string | null;
  dayOfWeek?: number;
  timingMode?: SeriesTimingMode;
  fixedTime?: string | null;
  playlistUrl?: string | null;
  status?: SeriesStatus;
  displayOrder?: number;
}

function mapRow(row: LectureSeriesRow): LectureSeries {
  return {
    id: row.id,
    title: JSON.parse(row.titleJson) as LocalizedString,
    teacherName: JSON.parse(row.teacherNameJson) as LocalizedString,
    description: JSON.parse(row.descriptionJson) as LocalizedString,
    coverImage: row.coverImage,
    dayOfWeek: row.dayOfWeek,
    timingMode: row.timingMode as SeriesTimingMode,
    fixedTime: row.fixedTime,
    playlistUrl: row.playlistUrl,
    status: row.status as SeriesStatus,
    displayOrder: row.displayOrder,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

function getDefaultLectureSeries(): LectureSeries[] {
  const now = 0;
  return DEFAULT_LECTURE_SERIES.map((item, idx) => ({
    id: `default-series-${idx + 1}`,
    title: item.title,
    teacherName: item.teacherName,
    description: item.description,
    coverImage: item.coverImage ?? null,
    dayOfWeek: item.dayOfWeek,
    timingMode: item.timingMode,
    fixedTime: item.fixedTime ?? null,
    playlistUrl: item.playlistUrl ?? null,
    status: item.status ?? 'Active',
    displayOrder: item.displayOrder ?? idx + 1,
    createdAt: now,
    updatedAt: now,
  }));
}

/** Returns public-visible (`Active` or `Paused`) lecture series ordered by `displayOrder`. */
export function findPublicVisible(): LectureSeries[] {
  try {
    const rows = getDb()
      .select()
      .from(lectureSeries)
      .where(ne(lectureSeries.status, 'Hidden'))
      .orderBy(asc(lectureSeries.displayOrder))
      .all();
    return rows.length > 0 ? rows.map(mapRow) : getDefaultLectureSeries();
  } catch {
    return getDefaultLectureSeries();
  }
}

/** Returns all lecture series ordered by `displayOrder`. */
export function findAll(): LectureSeries[] {
  const rows = getDb()
    .select()
    .from(lectureSeries)
    .orderBy(asc(lectureSeries.displayOrder))
    .all();
  return rows.map(mapRow);
}

/** Finds a single lecture series by ID or returns `null`. */
export function findById(id: string): LectureSeries | null {
  const row = getDb()
    .select()
    .from(lectureSeries)
    .where(eq(lectureSeries.id, id))
    .get();
  return row ? mapRow(row) : null;
}

/** Creates a new lecture series. */
export function create(input: CreateLectureSeriesInput): LectureSeries {
  const now = Date.now();
  const id = crypto.randomUUID();
  const row = getDb()
    .insert(lectureSeries)
    .values({
      id,
      titleJson: JSON.stringify(input.title),
      teacherNameJson: JSON.stringify(input.teacherName),
      descriptionJson: JSON.stringify(input.description),
      coverImage: input.coverImage ?? null,
      dayOfWeek: input.dayOfWeek,
      timingMode: input.timingMode,
      fixedTime: input.fixedTime ?? null,
      playlistUrl: input.playlistUrl ?? null,
      status: input.status ?? 'Active',
      displayOrder: input.displayOrder ?? 0,
      createdAt: now,
      updatedAt: now,
    })
    .returning()
    .get();
  return mapRow(row);
}

/** Updates an existing lecture series, throwing `NotFoundError` if missing. */
export function update(
  id: string,
  input: UpdateLectureSeriesInput,
): LectureSeries {
  const existing = findById(id);
  if (!existing) {
    throw new NotFoundError(`Lecture series "${id}" not found`);
  }

  const row = getDb()
    .update(lectureSeries)
    .set({
      titleJson:
        input.title !== undefined
          ? JSON.stringify(input.title)
          : JSON.stringify(existing.title),
      teacherNameJson:
        input.teacherName !== undefined
          ? JSON.stringify(input.teacherName)
          : JSON.stringify(existing.teacherName),
      descriptionJson:
        input.description !== undefined
          ? JSON.stringify(input.description)
          : JSON.stringify(existing.description),
      coverImage:
        input.coverImage !== undefined ? input.coverImage : existing.coverImage,
      dayOfWeek: input.dayOfWeek ?? existing.dayOfWeek,
      timingMode: input.timingMode ?? existing.timingMode,
      fixedTime:
        input.fixedTime !== undefined ? input.fixedTime : existing.fixedTime,
      playlistUrl:
        input.playlistUrl !== undefined
          ? input.playlistUrl
          : existing.playlistUrl,
      status: input.status ?? existing.status,
      displayOrder: input.displayOrder ?? existing.displayOrder,
      updatedAt: Date.now(),
    })
    .where(eq(lectureSeries.id, id))
    .returning()
    .get();

  if (!row) {
    throw new NotFoundError(`Lecture series "${id}" not found`);
  }
  return mapRow(row);
}

/** Deletes a lecture series by ID, throwing `NotFoundError` if missing. */
export function deleteById(id: string): LectureSeries {
  const existing = findById(id);
  if (!existing) {
    throw new NotFoundError(`Lecture series "${id}" not found`);
  }
  getDb().delete(lectureSeries).where(eq(lectureSeries.id, id)).run();
  return existing;
}
