ALTER TABLE `grant_inquiries` ADD `project_budget_cents` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `grant_inquiries` ADD `use_of_funds` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `grant_inquiries` ADD `intended_outcomes` text DEFAULT '' NOT NULL;