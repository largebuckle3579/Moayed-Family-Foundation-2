import grants from "@/data/grants.json";

export const runtime = "edge";

type RuntimeEnv = {
  DB: D1Database;
  GRANT_UPLOADS: R2Bucket;
};

type FieldErrors = Record<string, string>;

const MAX_REQUEST_BYTES = 12 * 1024 * 1024;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT = 3;
const ALLOWED_NONPROFIT_STATUSES = new Set([
  "501c3",
  "fiscal-sponsor",
  "pending",
  "other"
]);
const ALLOWED_CATEGORIES = new Set([
  ...grants.fundingPriorities.map((priority) => priority.id),
  "other"
]);
const REQUIRED_FIELDS = [
  "organizationName",
  "nonprofitStatus",
  "contactName",
  "contactEmail",
  "requestedAmount",
  "projectBudget",
  "projectTitle",
  "projectDescription",
  "useOfFunds",
  "intendedOutcomes",
  "populationServed",
  "serviceArea",
  "programCategory",
  "projectStartDate",
  "projectEndDate"
] as const;

function json(
  body: Record<string, unknown>,
  status = 200
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function textValue(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}

function isValidIsoDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
}

function safeFileName(name: string) {
  const cleaned = name
    .normalize("NFKC")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[.-]+|[.-]+$/g, "")
    .slice(0, 100);
  return cleaned || "document";
}

function fileExtension(name: string) {
  const lastDot = name.lastIndexOf(".");
  return lastDot >= 0 ? name.slice(lastDot).toLowerCase() : "";
}

async function hasValidSignature(file: File, extension: string) {
  const header = new Uint8Array(
    await file.slice(0, 8).arrayBuffer()
  );
  if (extension === ".pdf") {
    return header.length >= 5 &&
      header[0] === 0x25 &&
      header[1] === 0x50 &&
      header[2] === 0x44 &&
      header[3] === 0x46 &&
      header[4] === 0x2d;
  }
  if (extension === ".docx") {
    return header.length >= 4 &&
      header[0] === 0x50 &&
      header[1] === 0x4b &&
      header[2] === 0x03 &&
      header[3] === 0x04;
  }
  if (extension === ".doc") {
    const oleHeader = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
    return header.length >= oleHeader.length &&
      oleHeader.every((byte, index) => header[index] === byte);
  }
  return false;
}

async function ensureSchema(db: D1Database) {
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS grant_inquiries (
        id TEXT PRIMARY KEY NOT NULL,
        public_reference TEXT NOT NULL UNIQUE,
        organization_name TEXT NOT NULL,
        nonprofit_status TEXT NOT NULL,
        fiscal_sponsor_name TEXT,
        organization_website TEXT,
        contact_name TEXT NOT NULL,
        contact_email TEXT NOT NULL,
        contact_phone TEXT,
        requested_amount_cents INTEGER NOT NULL,
        project_budget_cents INTEGER DEFAULT 0 NOT NULL,
        project_title TEXT NOT NULL,
        project_description TEXT NOT NULL,
        use_of_funds TEXT DEFAULT '' NOT NULL,
        intended_outcomes TEXT DEFAULT '' NOT NULL,
        population_served TEXT NOT NULL,
        service_area TEXT NOT NULL,
        program_category TEXT NOT NULL,
        project_start_date TEXT NOT NULL,
        project_end_date TEXT NOT NULL,
        status TEXT DEFAULT 'received' NOT NULL,
        created_at TEXT NOT NULL
      )`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS grant_inquiry_files (
        id TEXT PRIMARY KEY NOT NULL,
        inquiry_id TEXT NOT NULL,
        object_key TEXT NOT NULL UNIQUE,
        original_name TEXT NOT NULL,
        content_type TEXT NOT NULL,
        size_bytes INTEGER NOT NULL,
        created_at TEXT NOT NULL,
        FOREIGN KEY (inquiry_id) REFERENCES grant_inquiries(id) ON DELETE CASCADE
      )`
    ),
    db.prepare(
      `CREATE TABLE IF NOT EXISTS submission_rate_limits (
        fingerprint TEXT PRIMARY KEY NOT NULL,
        window_start INTEGER NOT NULL,
        submission_count INTEGER NOT NULL
      )`
    ),
    db.prepare(
      "CREATE INDEX IF NOT EXISTS grant_inquiries_created_at_idx ON grant_inquiries(created_at)"
    ),
    db.prepare(
      "CREATE INDEX IF NOT EXISTS grant_inquiries_status_idx ON grant_inquiries(status)"
    ),
    db.prepare(
      "CREATE INDEX IF NOT EXISTS grant_inquiry_files_inquiry_idx ON grant_inquiry_files(inquiry_id)"
    )
  ]);
}

async function fingerprintRequest(request: Request) {
  const ip =
    request.headers.get("CF-Connecting-IP") ??
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ??
    "unknown";
  const userAgent = request.headers.get("User-Agent") ?? "unknown";
  const bytes = new TextEncoder().encode(
    `mff-grant-inquiry-v1:${ip}:${userAgent}`
  );
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function publicReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  const suffix = Array.from(bytes)
    .map((byte) => alphabet[byte % alphabet.length])
    .join("");
  return `MFF-${new Date().getUTCFullYear()}-${suffix}`;
}

export async function POST(request: Request) {
  const { env } = await import("cloudflare:workers");
  const runtimeEnv = env as unknown as RuntimeEnv;
  if (!runtimeEnv.DB || !runtimeEnv.GRANT_UPLOADS) {
    return json(
      { error: "The application service is temporarily unavailable." },
      503
    );
  }

  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return json({ error: "This submission origin is not allowed." }, 403);
  }

  const contentLength = Number(request.headers.get("Content-Length") ?? 0);
  if (contentLength > MAX_REQUEST_BYTES) {
    return json(
      { error: "The submission is larger than the 12 MB request limit." },
      413
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return json({ error: "The submitted form could not be read." }, 400);
  }

  if (textValue(formData, "faxNumber")) {
    return json({ ok: true, reference: publicReference() });
  }

  const startedAt = Number(textValue(formData, "formStartedAt"));
  const elapsed = Date.now() - startedAt;
  if (
    !Number.isFinite(startedAt) ||
    elapsed < 1500 ||
    elapsed > 24 * 60 * 60 * 1000
  ) {
    return json(
      { error: "Please refresh the form and try the submission again." },
      400
    );
  }

  const fieldErrors: FieldErrors = {};
  for (const field of REQUIRED_FIELDS) {
    if (!textValue(formData, field)) {
      fieldErrors[field] = "This field is required.";
    }
  }

  const nonprofitStatus = textValue(formData, "nonprofitStatus");
  if (
    nonprofitStatus &&
    !ALLOWED_NONPROFIT_STATUSES.has(nonprofitStatus)
  ) {
    fieldErrors.nonprofitStatus = "Select a valid nonprofit status.";
  }
  const fiscalSponsorName = textValue(formData, "fiscalSponsorName");
  if (nonprofitStatus === "fiscal-sponsor" && !fiscalSponsorName) {
    fieldErrors.fiscalSponsorName =
      "Enter the name of the proposed fiscal sponsor.";
  }

  const contactEmail = textValue(formData, "contactEmail");
  if (
    contactEmail &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)
  ) {
    fieldErrors.contactEmail = "Enter a valid email address.";
  }

  const amount = Number(textValue(formData, "requestedAmount"));
  if (!Number.isFinite(amount) || amount <= 0 || amount > 10_000_000) {
    fieldErrors.requestedAmount =
      "Enter an amount between $1 and $10,000,000.";
  }
  const projectBudget = Number(textValue(formData, "projectBudget"));
  if (
    !Number.isFinite(projectBudget) ||
    projectBudget <= 0 ||
    projectBudget > 100_000_000
  ) {
    fieldErrors.projectBudget =
      "Enter a total project budget between $1 and $100,000,000.";
  } else if (
    Number.isFinite(amount) &&
    amount > 0 &&
    amount > projectBudget
  ) {
    fieldErrors.requestedAmount =
      "The requested amount cannot exceed the total project budget.";
  }

  const projectDescription = textValue(formData, "projectDescription");
  if (
    projectDescription &&
    (projectDescription.length < 100 || projectDescription.length > 5000)
  ) {
    fieldErrors.projectDescription =
      "Project description must be 100–5,000 characters.";
  }
  const useOfFunds = textValue(formData, "useOfFunds");
  if (
    useOfFunds &&
    (useOfFunds.length < 100 || useOfFunds.length > 3000)
  ) {
    fieldErrors.useOfFunds =
      "Proposed use of funds must be 100–3,000 characters.";
  }
  const intendedOutcomes = textValue(formData, "intendedOutcomes");
  if (
    intendedOutcomes &&
    (intendedOutcomes.length < 100 || intendedOutcomes.length > 3000)
  ) {
    fieldErrors.intendedOutcomes =
      "Intended outcomes must be 100–3,000 characters.";
  }

  const programCategory = textValue(formData, "programCategory");
  if (programCategory && !ALLOWED_CATEGORIES.has(programCategory)) {
    fieldErrors.programCategory = "Select a valid funding priority.";
  }

  const projectStartDate = textValue(formData, "projectStartDate");
  const projectEndDate = textValue(formData, "projectEndDate");
  if (projectStartDate && !isValidIsoDate(projectStartDate)) {
    fieldErrors.projectStartDate = "Enter a valid project start date.";
  }
  if (projectEndDate && !isValidIsoDate(projectEndDate)) {
    fieldErrors.projectEndDate = "Enter a valid project end date.";
  }
  if (
    isValidIsoDate(projectStartDate) &&
    isValidIsoDate(projectEndDate) &&
    projectEndDate < projectStartDate
  ) {
    fieldErrors.projectEndDate =
      "The project end date must be after the start date.";
  }

  if (formData.get("certification") !== "on") {
    fieldErrors.certification =
      "Confirm that the information is accurate and authorized.";
  }

  const files = formData
    .getAll("supportingDocuments")
    .filter((value): value is File => value instanceof File && value.size > 0);
  if (files.length > grants.uploadRules.maxFiles) {
    fieldErrors.supportingDocuments =
      `Upload no more than ${grants.uploadRules.maxFiles} files.`;
  }

  let totalBytes = 0;
  for (const file of files) {
    totalBytes += file.size;
    const extension = fileExtension(file.name);
    if (
      !grants.uploadRules.acceptedExtensions.includes(
        extension as ".pdf" | ".doc" | ".docx"
      )
    ) {
      fieldErrors.supportingDocuments =
        "Documents must be PDF, DOC, or DOCX files.";
      continue;
    }
    if (file.size > grants.uploadRules.maxFileSizeMb * 1024 * 1024) {
      fieldErrors.supportingDocuments =
        `Each file must be ${grants.uploadRules.maxFileSizeMb} MB or smaller.`;
      continue;
    }
    if (!(await hasValidSignature(file, extension))) {
      fieldErrors.supportingDocuments =
        "One or more documents do not match the selected file type.";
    }
  }
  if (totalBytes > grants.uploadRules.maxTotalSizeMb * 1024 * 1024) {
    fieldErrors.supportingDocuments =
      `Combined uploads must be ${grants.uploadRules.maxTotalSizeMb} MB or smaller.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return json(
      {
        error: "Review the highlighted fields and try again.",
        fieldErrors
      },
      400
    );
  }

  await ensureSchema(runtimeEnv.DB);
  const now = Date.now();
  const fingerprint = await fingerprintRequest(request);
  const rate = await runtimeEnv.DB.prepare(
    `SELECT window_start, submission_count
     FROM submission_rate_limits
     WHERE fingerprint = ?`
  )
    .bind(fingerprint)
    .first<{ window_start: number; submission_count: number }>();
  const activeWindow =
    rate && now - rate.window_start < RATE_WINDOW_MS ? rate : null;
  if (activeWindow && activeWindow.submission_count >= RATE_LIMIT) {
    return json(
      {
        error:
          "Too many submissions were received from this connection. Try again later."
      },
      429
    );
  }

  const inquiryId = crypto.randomUUID();
  const reference = publicReference();
  const createdAt = new Date(now).toISOString();
  const uploadedKeys: string[] = [];
  const fileRecords: Array<{
    id: string;
    key: string;
    file: File;
  }> = [];

  try {
    for (const file of files) {
      const fileId = crypto.randomUUID();
      const key =
        `grant-inquiries/${inquiryId}/${fileId}-${safeFileName(file.name)}`;
      await runtimeEnv.GRANT_UPLOADS.put(key, file.stream(), {
        httpMetadata: {
          contentType: file.type || "application/octet-stream"
        },
        customMetadata: {
          inquiryId,
          originalName: safeFileName(file.name)
        }
      });
      uploadedKeys.push(key);
      fileRecords.push({ id: fileId, key, file });
    }

    const statements = [
      runtimeEnv.DB.prepare(
        `INSERT INTO grant_inquiries (
          id, public_reference, organization_name, nonprofit_status,
          fiscal_sponsor_name, organization_website, contact_name,
          contact_email, contact_phone, requested_amount_cents,
          project_budget_cents, project_title, project_description,
          use_of_funds, intended_outcomes, population_served, service_area,
          program_category, project_start_date, project_end_date, status,
          created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        inquiryId,
        reference,
        textValue(formData, "organizationName").slice(0, 160),
        nonprofitStatus,
        fiscalSponsorName.slice(0, 160) || null,
        textValue(formData, "organizationWebsite").slice(0, 240) || null,
        textValue(formData, "contactName").slice(0, 140),
        contactEmail.slice(0, 200),
        textValue(formData, "contactPhone").slice(0, 40) || null,
        Math.round(amount * 100),
        Math.round(projectBudget * 100),
        textValue(formData, "projectTitle").slice(0, 180),
        projectDescription,
        useOfFunds,
        intendedOutcomes,
        textValue(formData, "populationServed").slice(0, 1500),
        textValue(formData, "serviceArea").slice(0, 240),
        programCategory,
        projectStartDate,
        projectEndDate,
        "received",
        createdAt
      ),
      ...fileRecords.map(({ id, key, file }) =>
        runtimeEnv.DB.prepare(
          `INSERT INTO grant_inquiry_files (
            id, inquiry_id, object_key, original_name, content_type,
            size_bytes, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          id,
          inquiryId,
          key,
          safeFileName(file.name),
          file.type || "application/octet-stream",
          file.size,
          createdAt
        )
      ),
      runtimeEnv.DB.prepare(
        `INSERT INTO submission_rate_limits (
          fingerprint, window_start, submission_count
        ) VALUES (?, ?, 1)
        ON CONFLICT(fingerprint) DO UPDATE SET
          window_start = excluded.window_start,
          submission_count = CASE
            WHEN submission_rate_limits.window_start < ? THEN 1
            ELSE submission_rate_limits.submission_count + 1
          END`
      ).bind(
        fingerprint,
        activeWindow?.window_start ?? now,
        now - RATE_WINDOW_MS
      )
    ];
    await runtimeEnv.DB.batch(statements);
  } catch (error) {
    await Promise.allSettled(
      uploadedKeys.map((key) => runtimeEnv.GRANT_UPLOADS.delete(key))
    );
    console.error("Grant application submission failed", error);
    return json(
      {
        error:
          "The application could not be stored securely. Please try again later."
      },
      500
    );
  }

  return json({ ok: true, reference }, 201);
}
