CREATE TABLE `guest_events` (
	`id` text PRIMARY KEY NOT NULL,
	`title_json` text NOT NULL,
	`speaker_name_json` text NOT NULL,
	`short_note_json` text NOT NULL,
	`speaker_image` text,
	`starts_at_iso` text NOT NULL,
	`starts_at_epoch` integer NOT NULL,
	`recorded_video_url` text,
	`is_published` integer DEFAULT false NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_guest_events_pub_start` ON `guest_events` (`is_published`,`starts_at_epoch`);--> statement-breakpoint
CREATE TABLE `lecture_series` (
	`id` text PRIMARY KEY NOT NULL,
	`title_json` text NOT NULL,
	`teacher_name_json` text NOT NULL,
	`description_json` text NOT NULL,
	`cover_image` text,
	`day_of_week` integer NOT NULL,
	`timing_mode` text NOT NULL,
	`fixed_time` text,
	`playlist_url` text,
	`status` text DEFAULT 'Active' NOT NULL,
	`display_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_lecture_series_status_order` ON `lecture_series` (`status`,`display_order`);--> statement-breakpoint
CREATE TABLE `registration_submissions` (
	`id` text PRIMARY KEY NOT NULL,
	`full_name` text NOT NULL,
	`contact_info` text NOT NULL,
	`request_category` text NOT NULL,
	`message` text NOT NULL,
	`submitted_locale` text DEFAULT 'ar' NOT NULL,
	`status` text DEFAULT 'New' NOT NULL,
	`submitted_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_submissions_filter` ON `registration_submissions` (`status`,`request_category`,`submitted_at`);--> statement-breakpoint
CREATE TABLE `site_settings` (
	`id` integer PRIMARY KEY NOT NULL,
	`fajr_iqama_offset` integer DEFAULT 30 NOT NULL,
	`dhuhr_iqama_offset` integer DEFAULT 10 NOT NULL,
	`asr_iqama_offset` integer DEFAULT 10 NOT NULL,
	`maghrib_iqama_offset` integer DEFAULT 10 NOT NULL,
	`isha_iqama_offset` integer DEFAULT 10 NOT NULL,
	`phone_number` text DEFAULT '' NOT NULL,
	`whatsapp_url` text DEFAULT '' NOT NULL,
	`email` text DEFAULT '' NOT NULL,
	`social_links_json` text DEFAULT '{}' NOT NULL,
	`impact_stats_json` text DEFAULT '{}' NOT NULL,
	`updated_at` integer NOT NULL,
	CONSTRAINT "site_settings_singleton" CHECK("site_settings"."id" = 1)
);
