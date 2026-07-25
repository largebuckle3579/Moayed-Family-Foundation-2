CREATE TABLE `grant_inquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`public_reference` text NOT NULL,
	`organization_name` text NOT NULL,
	`nonprofit_status` text NOT NULL,
	`fiscal_sponsor_name` text,
	`organization_website` text,
	`contact_name` text NOT NULL,
	`contact_email` text NOT NULL,
	`contact_phone` text,
	`requested_amount_cents` integer NOT NULL,
	`project_title` text NOT NULL,
	`project_description` text NOT NULL,
	`population_served` text NOT NULL,
	`service_area` text NOT NULL,
	`program_category` text NOT NULL,
	`project_start_date` text NOT NULL,
	`project_end_date` text NOT NULL,
	`status` text DEFAULT 'received' NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `grant_inquiries_public_reference_unique` ON `grant_inquiries` (`public_reference`);--> statement-breakpoint
CREATE INDEX `grant_inquiries_created_at_idx` ON `grant_inquiries` (`created_at`);--> statement-breakpoint
CREATE INDEX `grant_inquiries_status_idx` ON `grant_inquiries` (`status`);--> statement-breakpoint
CREATE TABLE `grant_inquiry_files` (
	`id` text PRIMARY KEY NOT NULL,
	`inquiry_id` text NOT NULL,
	`object_key` text NOT NULL,
	`original_name` text NOT NULL,
	`content_type` text NOT NULL,
	`size_bytes` integer NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`inquiry_id`) REFERENCES `grant_inquiries`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `grant_inquiry_files_object_key_unique` ON `grant_inquiry_files` (`object_key`);--> statement-breakpoint
CREATE INDEX `grant_inquiry_files_inquiry_idx` ON `grant_inquiry_files` (`inquiry_id`);--> statement-breakpoint
CREATE TABLE `submission_rate_limits` (
	`fingerprint` text PRIMARY KEY NOT NULL,
	`window_start` integer NOT NULL,
	`submission_count` integer NOT NULL
);
