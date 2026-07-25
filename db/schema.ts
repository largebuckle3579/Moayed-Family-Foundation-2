import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const grantInquiries = sqliteTable(
  "grant_inquiries",
  {
    id: text("id").primaryKey(),
    publicReference: text("public_reference").notNull().unique(),
    organizationName: text("organization_name").notNull(),
    nonprofitStatus: text("nonprofit_status").notNull(),
    fiscalSponsorName: text("fiscal_sponsor_name"),
    organizationWebsite: text("organization_website"),
    contactName: text("contact_name").notNull(),
    contactEmail: text("contact_email").notNull(),
    contactPhone: text("contact_phone"),
    requestedAmountCents: integer("requested_amount_cents").notNull(),
    projectBudgetCents: integer("project_budget_cents").notNull().default(0),
    projectTitle: text("project_title").notNull(),
    projectDescription: text("project_description").notNull(),
    useOfFunds: text("use_of_funds").notNull().default(""),
    intendedOutcomes: text("intended_outcomes").notNull().default(""),
    populationServed: text("population_served").notNull(),
    serviceArea: text("service_area").notNull(),
    programCategory: text("program_category").notNull(),
    projectStartDate: text("project_start_date").notNull(),
    projectEndDate: text("project_end_date").notNull(),
    status: text("status").notNull().default("received"),
    createdAt: text("created_at").notNull()
  },
  (table) => [
    index("grant_inquiries_created_at_idx").on(table.createdAt),
    index("grant_inquiries_status_idx").on(table.status)
  ]
);

export const grantInquiryFiles = sqliteTable(
  "grant_inquiry_files",
  {
    id: text("id").primaryKey(),
    inquiryId: text("inquiry_id")
      .notNull()
      .references(() => grantInquiries.id, { onDelete: "cascade" }),
    objectKey: text("object_key").notNull().unique(),
    originalName: text("original_name").notNull(),
    contentType: text("content_type").notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    createdAt: text("created_at").notNull()
  },
  (table) => [
    index("grant_inquiry_files_inquiry_idx").on(table.inquiryId)
  ]
);

export const submissionRateLimits = sqliteTable(
  "submission_rate_limits",
  {
    fingerprint: text("fingerprint").primaryKey(),
    windowStart: integer("window_start").notNull(),
    submissionCount: integer("submission_count").notNull()
  }
);
