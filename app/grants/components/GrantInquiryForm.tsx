"use client";

import {
  FormEvent,
  useEffect,
  useRef,
  useState
} from "react";
import { useRouter } from "next/navigation";
import grants from "@/data/grants.json";

type FormErrors = Record<string, string>;

const requiredFields = [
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
];

function ErrorMessage({
  field,
  errors
}: {
  field: string;
  errors: FormErrors;
}) {
  return errors[field] ? (
    <span className="field-error" id={`${field}-error`} role="alert">
      {errors[field]}
    </span>
  ) : null;
}

function describedBy(field: string, errors: FormErrors, helpId?: string) {
  return [helpId, errors[field] ? `${field}-error` : null]
    .filter(Boolean)
    .join(" ") || undefined;
}

export function GrantInquiryForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [nonprofitStatus, setNonprofitStatus] = useState("");
  const startedAtRef = useRef<HTMLInputElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (startedAtRef.current) {
      startedAtRef.current.value = String(Date.now());
    }
  }, []);

  function validate(formData: FormData) {
    const nextErrors: FormErrors = {};
    for (const field of requiredFields) {
      const value = String(formData.get(field) ?? "").trim();
      if (!value) nextErrors[field] = "This field is required.";
    }

    const email = String(formData.get("contactEmail") ?? "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.contactEmail = "Enter a valid email address.";
    }
    const amount = Number(formData.get("requestedAmount"));
    if (!Number.isFinite(amount) || amount <= 0) {
      nextErrors.requestedAmount =
        "Enter a requested amount greater than zero.";
    }
    const projectBudget = Number(formData.get("projectBudget"));
    if (!Number.isFinite(projectBudget) || projectBudget <= 0) {
      nextErrors.projectBudget =
        "Enter a total project budget greater than zero.";
    } else if (
      Number.isFinite(amount) &&
      amount > 0 &&
      amount > projectBudget
    ) {
      nextErrors.requestedAmount =
        "The requested amount cannot exceed the total project budget.";
    }
    const description = String(
      formData.get("projectDescription") ?? ""
    ).trim();
    if (description && description.length < 100) {
      nextErrors.projectDescription =
        "Provide at least 100 characters so reviewers can understand the project.";
    }
    const useOfFunds = String(formData.get("useOfFunds") ?? "").trim();
    if (useOfFunds && useOfFunds.length < 100) {
      nextErrors.useOfFunds =
        "Provide at least 100 characters explaining how the grant would be spent.";
    }
    const intendedOutcomes = String(
      formData.get("intendedOutcomes") ?? ""
    ).trim();
    if (intendedOutcomes && intendedOutcomes.length < 100) {
      nextErrors.intendedOutcomes =
        "Provide at least 100 characters describing the intended outcomes.";
    }
    const start = String(formData.get("projectStartDate") ?? "");
    const end = String(formData.get("projectEndDate") ?? "");
    if (start && end && end < start) {
      nextErrors.projectEndDate =
        "The project end date must be after the start date.";
    }
    if (
      formData.get("nonprofitStatus") === "fiscal-sponsor" &&
      !String(formData.get("fiscalSponsorName") ?? "").trim()
    ) {
      nextErrors.fiscalSponsorName =
        "Enter the name of the proposed fiscal sponsor.";
    }
    if (formData.get("certification") !== "on") {
      nextErrors.certification =
        "Confirm that the information is accurate and appropriate to submit.";
    }

    const files = formData
      .getAll("supportingDocuments")
      .filter((value): value is File => value instanceof File && value.size > 0);
    if (files.length > grants.uploadRules.maxFiles) {
      nextErrors.supportingDocuments = `Upload no more than ${grants.uploadRules.maxFiles} files.`;
    }
    const allowedExtensions = new Set(grants.uploadRules.acceptedExtensions);
    let totalSize = 0;
    for (const file of files) {
      totalSize += file.size;
      const extension = file.name
        .slice(file.name.lastIndexOf("."))
        .toLowerCase();
      if (!allowedExtensions.has(extension)) {
        nextErrors.supportingDocuments =
          "Documents must be PDF, DOC, or DOCX files.";
      }
      if (file.size > grants.uploadRules.maxFileSizeMb * 1024 * 1024) {
        nextErrors.supportingDocuments = `Each file must be ${grants.uploadRules.maxFileSizeMb} MB or smaller.`;
      }
    }
    if (totalSize > grants.uploadRules.maxTotalSizeMb * 1024 * 1024) {
      nextErrors.supportingDocuments = `Combined uploads must be ${grants.uploadRules.maxTotalSizeMb} MB or smaller.`;
    }
    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const nextErrors = validate(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/grant-inquiries", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });
      const payload = (await response.json()) as {
        error?: string;
        fieldErrors?: FormErrors;
        reference?: string;
      };
      if (!response.ok || !payload.reference) {
        const serverErrors = payload.fieldErrors ?? {
          form:
            payload.error ??
            "We could not submit the application. Please review the form and try again."
        };
        setErrors(serverErrors);
        requestAnimationFrame(() => errorSummaryRef.current?.focus());
        return;
      }
      router.push(
        `/grants/apply/confirmation?reference=${encodeURIComponent(
          payload.reference
        )}`
      );
    } catch {
      setErrors({
        form:
          "The submission could not reach the Foundation. Check your connection and try again."
      });
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="grant-application-form"
      onSubmit={handleSubmit}
      noValidate
      encType="multipart/form-data"
    >
      {Object.keys(errors).length > 0 ? (
        <div
          className="form-error-summary"
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
        >
          <h2>Please review the application.</h2>
          <p>
            {errors.form ??
              "One or more fields need attention before the application can be submitted."}
          </p>
        </div>
      ) : null}

      <input
        ref={startedAtRef}
        type="hidden"
        name="formStartedAt"
        defaultValue=""
      />
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="faxNumber">Leave this field empty</label>
        <input
          id="faxNumber"
          name="faxNumber"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <section className="form-section" aria-labelledby="organization-heading">
        <div className="form-section-heading">
          <span>01</span>
          <div>
            <h2 id="organization-heading">Organization</h2>
            <p>Tell us who is submitting the application.</p>
          </div>
        </div>
        <div className="form-grid">
          <div className="form-field form-field-wide">
            <label htmlFor="organizationName">Organization name</label>
            <input
              id="organizationName"
              name="organizationName"
              type="text"
              maxLength={160}
              autoComplete="organization"
              aria-invalid={Boolean(errors.organizationName)}
              aria-describedby={describedBy("organizationName", errors)}
            />
            <ErrorMessage field="organizationName" errors={errors} />
          </div>
          <div className="form-field">
            <label htmlFor="nonprofitStatus">Nonprofit status</label>
            <select
              id="nonprofitStatus"
              name="nonprofitStatus"
              value={nonprofitStatus}
              onChange={(event) => {
                setNonprofitStatus(event.target.value);
                setErrors((current) => ({
                  ...current,
                  nonprofitStatus: ""
                }));
              }}
              aria-invalid={Boolean(errors.nonprofitStatus)}
              aria-describedby={describedBy("nonprofitStatus", errors)}
            >
              <option value="">Select status</option>
              <option value="501c3">IRS-recognized 501(c)(3)</option>
              <option value="fiscal-sponsor">Using a fiscal sponsor</option>
              <option value="pending">IRS application pending</option>
              <option value="other">Other</option>
            </select>
            <ErrorMessage field="nonprofitStatus" errors={errors} />
          </div>
          <div className="form-field">
            <label htmlFor="organizationWebsite">
              Organization website <span>(optional)</span>
            </label>
            <input
              id="organizationWebsite"
              name="organizationWebsite"
              type="url"
              inputMode="url"
              maxLength={240}
              placeholder="https://"
              autoComplete="url"
            />
          </div>
          {nonprofitStatus === "fiscal-sponsor" ? (
            <div className="form-field form-field-wide">
              <label htmlFor="fiscalSponsorName">Fiscal sponsor name</label>
              <input
                id="fiscalSponsorName"
                name="fiscalSponsorName"
                type="text"
                maxLength={160}
                aria-invalid={Boolean(errors.fiscalSponsorName)}
                aria-describedby={describedBy("fiscalSponsorName", errors)}
              />
              <ErrorMessage field="fiscalSponsorName" errors={errors} />
            </div>
          ) : null}
        </div>
      </section>

      <section className="form-section" aria-labelledby="contact-heading">
        <div className="form-section-heading">
          <span>02</span>
          <div>
            <h2 id="contact-heading">Primary contact</h2>
            <p>Who should the Foundation contact about this application?</p>
          </div>
        </div>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="contactName">Contact name</label>
            <input
              id="contactName"
              name="contactName"
              type="text"
              maxLength={140}
              autoComplete="name"
              aria-invalid={Boolean(errors.contactName)}
              aria-describedby={describedBy("contactName", errors)}
            />
            <ErrorMessage field="contactName" errors={errors} />
          </div>
          <div className="form-field">
            <label htmlFor="contactEmail">Email</label>
            <input
              id="contactEmail"
              name="contactEmail"
              type="email"
              inputMode="email"
              maxLength={200}
              autoComplete="email"
              aria-invalid={Boolean(errors.contactEmail)}
              aria-describedby={describedBy("contactEmail", errors)}
            />
            <ErrorMessage field="contactEmail" errors={errors} />
          </div>
          <div className="form-field">
            <label htmlFor="contactPhone">
              Phone <span>(optional)</span>
            </label>
            <input
              id="contactPhone"
              name="contactPhone"
              type="tel"
              inputMode="tel"
              maxLength={40}
              autoComplete="tel"
            />
          </div>
        </div>
      </section>

      <section className="form-section" aria-labelledby="project-heading">
        <div className="form-section-heading">
          <span>03</span>
          <div>
            <h2 id="project-heading">Funding request & intended impact</h2>
            <p>
              Explain the need, proposed work, use of funds, outcomes, budget,
              timing, and people served.
            </p>
          </div>
        </div>
        <div className="form-grid">
          <div className="form-field form-field-wide">
            <label htmlFor="projectTitle">Project title</label>
            <input
              id="projectTitle"
              name="projectTitle"
              type="text"
              maxLength={180}
              aria-invalid={Boolean(errors.projectTitle)}
              aria-describedby={describedBy("projectTitle", errors)}
            />
            <ErrorMessage field="projectTitle" errors={errors} />
          </div>
          <div className="form-field">
            <label htmlFor="programCategory">Funding priority</label>
            <select
              id="programCategory"
              name="programCategory"
              aria-invalid={Boolean(errors.programCategory)}
              aria-describedby={describedBy("programCategory", errors)}
            >
              <option value="">Select priority</option>
              {grants.fundingPriorities.map((priority) => (
                <option key={priority.id} value={priority.id}>
                  {priority.label}
                </option>
              ))}
              <option value="other">Other charitable program area</option>
            </select>
            <ErrorMessage field="programCategory" errors={errors} />
          </div>
          <div className="form-field">
            <label htmlFor="requestedAmount">Requested amount</label>
            <div className="currency-field">
              <span aria-hidden="true">$</span>
              <input
                id="requestedAmount"
                name="requestedAmount"
                type="number"
                min="1"
                max="10000000"
                step="1"
                inputMode="numeric"
                aria-invalid={Boolean(errors.requestedAmount)}
                aria-describedby={describedBy(
                  "requestedAmount",
                  errors,
                  "requestedAmount-help"
                )}
              />
            </div>
            <span className="field-help" id="requestedAmount-help">
              No minimum or maximum has been published.
            </span>
            <ErrorMessage field="requestedAmount" errors={errors} />
          </div>
          <div className="form-field">
            <label htmlFor="projectBudget">Total project budget</label>
            <div className="currency-field">
              <span aria-hidden="true">$</span>
              <input
                id="projectBudget"
                name="projectBudget"
                type="number"
                min="1"
                max="100000000"
                step="1"
                inputMode="numeric"
                aria-invalid={Boolean(errors.projectBudget)}
                aria-describedby={describedBy(
                  "projectBudget",
                  errors,
                  "projectBudget-help"
                )}
              />
            </div>
            <span className="field-help" id="projectBudget-help">
              Enter the total cost of the proposed project, not the
              organization&apos;s annual budget.
            </span>
            <ErrorMessage field="projectBudget" errors={errors} />
          </div>
          <div className="form-field form-field-wide">
            <label htmlFor="projectDescription">
              Community need and project approach
            </label>
            <textarea
              id="projectDescription"
              name="projectDescription"
              rows={8}
              minLength={100}
              maxLength={5000}
              placeholder="Describe the community need, the proposed activities, and why your organization is well positioned to carry out this work."
              aria-invalid={Boolean(errors.projectDescription)}
              aria-describedby={describedBy(
                "projectDescription",
                errors,
                "projectDescription-help"
              )}
            />
            <span className="field-help" id="projectDescription-help">
              100–5,000 characters. Do not include sensitive personal
              information about individual participants.
            </span>
              <ErrorMessage field="projectDescription" errors={errors} />
          </div>
          <div className="form-field form-field-wide">
            <label htmlFor="useOfFunds">Proposed use of grant funds</label>
            <textarea
              id="useOfFunds"
              name="useOfFunds"
              rows={6}
              minLength={100}
              maxLength={3000}
              placeholder="Explain specifically how the requested grant would be allocated—for example, program staff, participant support, housing, supplies, professional services, transportation, or other project costs."
              aria-invalid={Boolean(errors.useOfFunds)}
              aria-describedby={describedBy(
                "useOfFunds",
                errors,
                "useOfFunds-help"
              )}
            />
            <span className="field-help" id="useOfFunds-help">
              100–3,000 characters. Be specific enough for reviewers to
              understand the relationship between the request and the project
              budget.
            </span>
            <ErrorMessage field="useOfFunds" errors={errors} />
          </div>
          <div className="form-field form-field-wide">
            <label htmlFor="intendedOutcomes">
              Intended outcomes and measurement
            </label>
            <textarea
              id="intendedOutcomes"
              name="intendedOutcomes"
              rows={6}
              minLength={100}
              maxLength={3000}
              placeholder="Describe what should be different for participants if the project succeeds and how your organization will track progress."
              aria-invalid={Boolean(errors.intendedOutcomes)}
              aria-describedby={describedBy(
                "intendedOutcomes",
                errors,
                "intendedOutcomes-help"
              )}
            />
            <span className="field-help" id="intendedOutcomes-help">
              100–3,000 characters. Include practical outputs or outcomes and
              the evidence you expect to collect.
            </span>
            <ErrorMessage field="intendedOutcomes" errors={errors} />
          </div>
          <div className="form-field form-field-wide">
            <label htmlFor="populationServed">Population served</label>
            <textarea
              id="populationServed"
              name="populationServed"
              rows={4}
              maxLength={1500}
              placeholder="Who will participate or benefit, and approximately how many people do you expect to serve?"
              aria-invalid={Boolean(errors.populationServed)}
              aria-describedby={describedBy("populationServed", errors)}
            />
            <ErrorMessage field="populationServed" errors={errors} />
          </div>
          <div className="form-field form-field-wide">
            <label htmlFor="serviceArea">Geographic location</label>
            <input
              id="serviceArea"
              name="serviceArea"
              type="text"
              maxLength={240}
              placeholder="City, county, region, or service area"
              aria-invalid={Boolean(errors.serviceArea)}
              aria-describedby={describedBy("serviceArea", errors)}
            />
            <ErrorMessage field="serviceArea" errors={errors} />
          </div>
          <div className="form-field">
            <label htmlFor="projectStartDate">Project start date</label>
            <input
              id="projectStartDate"
              name="projectStartDate"
              type="date"
              aria-invalid={Boolean(errors.projectStartDate)}
              aria-describedby={describedBy("projectStartDate", errors)}
            />
            <ErrorMessage field="projectStartDate" errors={errors} />
          </div>
          <div className="form-field">
            <label htmlFor="projectEndDate">Project end date</label>
            <input
              id="projectEndDate"
              name="projectEndDate"
              type="date"
              aria-invalid={Boolean(errors.projectEndDate)}
              aria-describedby={describedBy("projectEndDate", errors)}
            />
            <ErrorMessage field="projectEndDate" errors={errors} />
          </div>
        </div>
      </section>

      <section className="form-section" aria-labelledby="documents-heading">
        <div className="form-section-heading">
          <span>04</span>
          <div>
            <h2 id="documents-heading">Supporting documents</h2>
            <p>Upload only documents needed for this application.</p>
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="supportingDocuments">
            Supporting documents <span>(optional)</span>
          </label>
          <input
            id="supportingDocuments"
            name="supportingDocuments"
            type="file"
            multiple
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            aria-invalid={Boolean(errors.supportingDocuments)}
            aria-describedby={describedBy(
              "supportingDocuments",
              errors,
              "supportingDocuments-help"
            )}
          />
          <span className="field-help" id="supportingDocuments-help">
            Up to {grants.uploadRules.maxFiles} PDF, DOC, or DOCX files;{" "}
            {grants.uploadRules.maxFileSizeMb} MB per file and{" "}
            {grants.uploadRules.maxTotalSizeMb} MB combined. Never upload Social
            Security numbers, passports, bank details, or participant records.
          </span>
          <ErrorMessage field="supportingDocuments" errors={errors} />
        </div>
      </section>

      <section className="form-section form-section-final">
        <label className="certification-field">
          <input
            type="checkbox"
            name="certification"
            aria-invalid={Boolean(errors.certification)}
            aria-describedby={describedBy("certification", errors)}
          />
          <span>
            I confirm that I am authorized to submit this application, the
            information is accurate to the best of my knowledge, and uploaded
            documents do not contain unnecessary sensitive personal data.
          </span>
        </label>
        <ErrorMessage field="certification" errors={errors} />
        <button
          className="button button-primary application-submit"
          type="submit"
          disabled={submitting}
        >
          {submitting ? "Submitting securely…" : "Submit grant application"}
        </button>
        <p className="submission-note">
          Submission is not a guarantee of eligibility, review, or funding.
          Spam and unusually frequent submissions are automatically blocked.
        </p>
      </section>
    </form>
  );
}
