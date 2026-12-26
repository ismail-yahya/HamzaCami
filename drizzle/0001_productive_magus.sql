CREATE TABLE `guest_scholars` (
	`id` text PRIMARY KEY NOT NULL,
	`name_json` text NOT NULL,
	`image` text,
	`display_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_guest_scholars_order` ON `guest_scholars` (`display_order`);