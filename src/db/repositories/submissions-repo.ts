import crypto from 'node:crypto';
import { and, desc, eq, type SQL } from 'drizzle-orm';
import { getDb } from '@/db';
import {
  registrationSubmissions,
  type RegistrationSubmissionRow,
} from '@/db/schema';
import { NotFoundError } from '@/lib/errors';

/** Allowed workflow statuses for a registration submission. */
export type SubmissionStatus = 'New' | 'Contacted' | 'Resolved' | 'Archived';

/** Domain representation of a registration submission. */
export interface RegistrationSubmission {
  id: string;
  fullName: string;
  contactInfo: string;
  requestCategory: string;
  message: string;
  submittedLocale: string;
  status: SubmissionStatus;
  submittedAt: number;
}

/** Input payload for creating a public submission. */
export interface CreateSubmissionInput {
  fullName: string;
  contactInfo: string;
  requestCategory: string;
  message: string;
  submittedLocale: 'ar' | 'tr' | 'en';
}

/** Optional filters for listing submissions. */
export interface SubmissionFilter {
  category?: string;
  status?: SubmissionStatus;
}

function mapRow(row: RegistrationSubmissionRow): RegistrationSubmission {
  return {
    id: row.id,
    fullName: row.fullName,
    contactInfo: row.contactInfo,
    requestCategory: row.requestCategory,
    message: row.message,
    submittedLocale: row.submittedLocale,
    status: row.status as SubmissionStatus,
    submittedAt: row.submittedAt,
  };
}

/** Inserts a new submission and returns only opaque metadata (no PII). */
export function create(input: CreateSubmissionInput): {
  id: string;
  status: SubmissionStatus;
  submittedAt: number;
} {
  const id = crypto.randomUUID();
  const submittedAt = Date.now();
  getDb()
    .insert(registrationSubmissions)
    .values({
      id,
      fullName: input.fullName,
      contactInfo: input.contactInfo,
      requestCategory: input.requestCategory,
      message: input.message,
      submittedLocale: input.submittedLocale,
      status: 'New',
      submittedAt,
    })
    .run();
  return { id, status: 'New', submittedAt };
}

/** Returns submissions matching optional category/status filters ordered newest first. */
export function findFiltered(
  filter: SubmissionFilter = {},
): RegistrationSubmission[] {
  const conditions: SQL[] = [];
  if (filter.category) {
    conditions.push(
      eq(registrationSubmissions.requestCategory, filter.category),
    );
  }
  if (filter.status) {
    conditions.push(eq(registrationSubmissions.status, filter.status));
  }

  const baseQuery = getDb().select().from(registrationSubmissions);
  const rows =
    conditions.length > 0
      ? baseQuery
          .where(and(...conditions))
          .orderBy(desc(registrationSubmissions.submittedAt))
          .all()
      : baseQuery.orderBy(desc(registrationSubmissions.submittedAt)).all();
  return rows.map(mapRow);
}

/** Updates a submission status, throwing `NotFoundError` if missing. */
export function updateStatus(
  id: string,
  status: SubmissionStatus,
): RegistrationSubmission {
  const row = getDb()
    .update(registrationSubmissions)
    .set({ status })
    .where(eq(registrationSubmissions.id, id))
    .returning()
    .get();
  if (!row) {
    throw new NotFoundError(`Submission "${id}" not found`);
  }
  return mapRow(row);
}

/** Permanently hard-deletes a submission for KVKK compliance. */
export function deleteById(id: string): void {
  const result = getDb()
    .delete(registrationSubmissions)
    .where(eq(registrationSubmissions.id, id))
    .run();
  if (result.changes === 0) {
    throw new NotFoundError(`Submission "${id}" not found`);
  }
}
