import { sql } from 'drizzle-orm';
import {
  check,
  index,
  integer,
  sqliteTable,
  text,
} from 'drizzle-orm/sqlite-core';

/**
 * Scheduled guest events and special lectures table.
 */
export const guestEvents = sqliteTable(
  'guest_events',
  {
    id: text('id').primaryKey(),
    titleJson: text('title_json').notNull(),
    speakerNameJson: text('speaker_name_json').notNull(),
    shortNoteJson: text('short_note_json').notNull(),
    speakerImage: text('speaker_image'),
    startsAtIso: text('starts_at_iso').notNull(),
    startsAtEpoch: integer('starts_at_epoch').notNull(),
    recordedVideoUrl: text('recorded_video_url'),
    isPublished: integer('is_published', { mode: 'boolean' })
      .notNull()
      .default(false),
    createdAt: integer('created_at').notNull(),
    updatedAt: integer('updated_at').notNull(),
  },
  (table) => [
    index('idx_guest_events_pub_start').on(
      table.isPublished,
      table.startsAtEpoch,
    ),
  ],
);

/**
 * Ongoing weekly lecture series table.
 */
export const lectureSeries = sqliteTable(
  'lecture_series',
  {
    id: text('id').primaryKey(),
    titleJson: text('title_json').notNull(),
    teacherNameJson: text('teacher_name_json').notNull(),
    descriptionJson: text('description_json').notNull(),
    coverImage: text('cover_image'),
    dayOfWeek: integer('day_of_week').notNull(),
    timingMode: text('timing_mode').notNull(),
    fixedTime: text('fixed_time'),
    playlistUrl: text('playlist_url'),
    status: text('status').notNull().default('Active'),
    displayOrder: integer('display_order').notNull().default(0),
    createdAt: integer('created_at').notNull(),
    updatedAt: integer('updated_at').notNull(),
  },
  (table) => [
    index('idx_lecture_series_status_order').on(
      table.status,
      table.displayOrder,
    ),
  ],
);

/**
 * Public registration and contact submissions table.
 * PII columns: `fullName`, `contactInfo`, `message`.
 */
export const registrationSubmissions = sqliteTable(
  'registration_submissions',
  {
    id: text('id').primaryKey(),
    /** PII: Applicant full name */
    fullName: text('full_name').notNull(),
    /** PII: Applicant email or phone number */
    contactInfo: text('contact_info').notNull(),
    requestCategory: text('request_category').notNull(),
    /** PII: Applicant message content */
    message: text('message').notNull(),
    submittedLocale: text('submitted_locale').notNull().default('ar'),
    status: text('status').notNull().default('New'),
    submittedAt: integer('submitted_at').notNull(),
  },
  (table) => [
    index('idx_submissions_filter').on(
      table.status,
      table.requestCategory,
      table.submittedAt,
    ),
  ],
);

/**
 * Singleton site settings table constrained to `id = 1`.
 */
export const siteSettings = sqliteTable(
  'site_settings',
  {
    id: integer('id').primaryKey(),
    fajrIqamaOffset: integer('fajr_iqama_offset').notNull().default(30),
    dhuhrIqamaOffset: integer('dhuhr_iqama_offset').notNull().default(10),
    asrIqamaOffset: integer('asr_iqama_offset').notNull().default(10),
    maghribIqamaOffset: integer('maghrib_iqama_offset').notNull().default(10),
    ishaIqamaOffset: integer('isha_iqama_offset').notNull().default(10),
    phoneNumber: text('phone_number').notNull().default(''),
    whatsappUrl: text('whatsapp_url').notNull().default(''),
    email: text('email').notNull().default(''),
    socialLinksJson: text('social_links_json').notNull().default('{}'),
    impactStatsJson: text('impact_stats_json').notNull().default('{}'),
    updatedAt: integer('updated_at').notNull(),
  },
  (table) => [check('site_settings_singleton', sql`${table.id} = 1`)],
);

/** Inferred select row type for `guest_events`. */
export type GuestEventRow = typeof guestEvents.$inferSelect;
/** Inferred insert row type for `guest_events`. */
export type NewGuestEventRow = typeof guestEvents.$inferInsert;

/** Inferred select row type for `lecture_series`. */
export type LectureSeriesRow = typeof lectureSeries.$inferSelect;
/** Inferred insert row type for `lecture_series`. */
export type NewLectureSeriesRow = typeof lectureSeries.$inferInsert;

/** Inferred select row type for `registration_submissions`. */
export type RegistrationSubmissionRow =
  typeof registrationSubmissions.$inferSelect;
/** Inferred insert row type for `registration_submissions`. */
export type NewRegistrationSubmissionRow =
  typeof registrationSubmissions.$inferInsert;

/**
 * Visiting scholars showcase table (name and photo only).
 */
export const guestScholars = sqliteTable(
  'guest_scholars',
  {
    id: text('id').primaryKey(),
    nameJson: text('name_json').notNull(),
    image: text('image'),
    displayOrder: integer('display_order').notNull().default(0),
    createdAt: integer('created_at').notNull(),
    updatedAt: integer('updated_at').notNull(),
  },
  (table) => [index('idx_guest_scholars_order').on(table.displayOrder)],
);

/** Inferred select row type for `site_settings`. */
export type SiteSettingsRow = typeof siteSettings.$inferSelect;
/** Inferred insert row type for `site_settings`. */
export type NewSiteSettingsRow = typeof siteSettings.$inferInsert;

/** Inferred select row type for `guest_scholars`. */
export type GuestScholarRow = typeof guestScholars.$inferSelect;
/** Inferred insert row type for `guest_scholars`. */
export type NewGuestScholarRow = typeof guestScholars.$inferInsert;
