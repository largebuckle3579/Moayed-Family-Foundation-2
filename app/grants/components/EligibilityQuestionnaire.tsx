"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import grants from "@/data/grants.json";

type Answers = {
  applicantType: string;
  communityConnection: string;
  geography: string;
  category: string;
  amount: string;
  startDate: string;
  endDate: string;
};

const initialAnswers: Answers = {
  applicantType: "",
  communityConnection: "",
  geography: "",
  category: "",
  amount: "",
  startDate: "",
  endDate: ""
};

type Result = {
  aligned: boolean;
  reasons: string[];
};

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <span className="field-error" id={id} role="alert">
      {message}
    </span>
  ) : null;
}

export function EligibilityQuestionnaire() {
  const [answers, setAnswers] = useState(initialAnswers);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function update(name: keyof Answers, value: string) {
    setAnswers((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setResult(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    for (const [name, value] of Object.entries(answers)) {
      if (!value) nextErrors[name] = "Please answer this question.";
    }
    if (answers.amount && Number(answers.amount) <= 0) {
      nextErrors.amount = "Enter a requested amount greater than zero.";
    }
    if (
      answers.startDate &&
      answers.endDate &&
      answers.endDate < answers.startDate
    ) {
      nextErrors.endDate = "The end date must be after the start date.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const reasons: string[] = [];
    if (answers.applicantType !== "individual") {
      reasons.push(
        "This award program accepts applications from individuals only, not organizations, nonprofits, companies, or businesses."
      );
    }
    if (answers.communityConnection !== "yes") {
      reasons.push(
        "The current program is intended for refugees, immigrants, and their immediate family members."
      );
    }
    if (answers.geography !== "bay-area") {
      reasons.push(
        "Applicants in the San Francisco Bay Area receive geographic priority, although other locations may be considered."
      );
    }

    setResult({
      aligned:
        answers.applicantType === "individual" &&
        answers.communityConnection === "yes",
      reasons
    });
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  return (
    <form className="questionnaire-form" onSubmit={handleSubmit} noValidate>
      <fieldset aria-invalid={Boolean(errors.applicantType)}>
        <legend>1. Who are you applying for?</legend>
        <div className="radio-grid">
          {[
            ["individual", "Myself or my immediate family"],
            ["organization", "An organization or nonprofit"],
            ["business", "A company or business"]
          ].map(([value, label]) => (
            <label key={value}>
              <input
                type="radio"
                name="applicantType"
                value={value}
                checked={answers.applicantType === value}
                onChange={(event) =>
                  update("applicantType", event.target.value)
                }
                aria-describedby={
                  errors.applicantType ? "applicantType-error" : undefined
                }
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <FieldError id="applicantType-error" message={errors.applicantType} />
      </fieldset>

      <fieldset aria-invalid={Boolean(errors.communityConnection)}>
        <legend>
          2. Are you a refugee, immigrant, or immediate family member of one?
        </legend>
        <div className="radio-grid radio-grid-compact">
          {[
            ["yes", "Yes"],
            ["no", "No"],
            ["unsure", "I am not sure"]
          ].map(([value, label]) => (
            <label key={value}>
              <input
                type="radio"
                name="communityConnection"
                value={value}
                checked={answers.communityConnection === value}
                onChange={(event) =>
                  update("communityConnection", event.target.value)
                }
                aria-describedby={
                  errors.communityConnection
                    ? "communityConnection-error"
                    : undefined
                }
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <FieldError
          id="communityConnection-error"
          message={errors.communityConnection}
        />
      </fieldset>

      <fieldset aria-invalid={Boolean(errors.geography)}>
        <legend>3. Where do you currently live?</legend>
        <div className="radio-grid">
          {[
            ["bay-area", "San Francisco Bay Area"],
            ["california", "Elsewhere in California"],
            ["national", "Elsewhere in the United States"],
            ["international", "Outside the United States"]
          ].map(([value, label]) => (
            <label key={value}>
              <input
                type="radio"
                name="geography"
                value={value}
                checked={answers.geography === value}
                onChange={(event) => update("geography", event.target.value)}
                aria-describedby={
                  errors.geography ? "geography-error" : undefined
                }
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <FieldError id="geography-error" message={errors.geography} />
      </fieldset>

      <div className="form-field">
        <label htmlFor="questionnaire-category">
          4. What would the assistance primarily support?
        </label>
        <select
          id="questionnaire-category"
          value={answers.category}
          onChange={(event) => update("category", event.target.value)}
          aria-invalid={Boolean(errors.category)}
          aria-describedby={errors.category ? "category-error" : undefined}
        >
          <option value="">Select a category</option>
          {grants.fundingPriorities.map((priority) => (
            <option key={priority.id} value={priority.id}>
              {priority.label}
            </option>
          ))}
        </select>
        <FieldError id="category-error" message={errors.category} />
      </div>

      <div className="form-field">
        <label htmlFor="questionnaire-amount">
          5. What amount do you expect to request?
        </label>
        <div className="currency-field">
          <span aria-hidden="true">$</span>
          <input
            id="questionnaire-amount"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            value={answers.amount}
            onChange={(event) => update("amount", event.target.value)}
            aria-invalid={Boolean(errors.amount)}
            aria-describedby="amount-help amount-error"
          />
        </div>
        <span className="field-help" id="amount-help">
          Request the actual amount needed and explain its intended use in the
          application.
        </span>
        <FieldError id="amount-error" message={errors.amount} />
      </div>

      <div className="date-field-grid">
        <div className="form-field">
          <label htmlFor="questionnaire-start">6. When would support begin?</label>
          <input
            id="questionnaire-start"
            type="date"
            value={answers.startDate}
            onChange={(event) => update("startDate", event.target.value)}
            aria-invalid={Boolean(errors.startDate)}
            aria-describedby={
              errors.startDate ? "questionnaire-start-error" : undefined
            }
          />
          <FieldError
            id="questionnaire-start-error"
            message={errors.startDate}
          />
        </div>
        <div className="form-field">
          <label htmlFor="questionnaire-end">When would the funds be used?</label>
          <input
            id="questionnaire-end"
            type="date"
            value={answers.endDate}
            onChange={(event) => update("endDate", event.target.value)}
            aria-invalid={Boolean(errors.endDate)}
            aria-describedby={
              errors.endDate ? "questionnaire-end-error" : undefined
            }
          />
          <FieldError
            id="questionnaire-end-error"
            message={errors.endDate}
          />
        </div>
      </div>

      <button className="button button-primary" type="submit">
        Check apparent eligibility
      </button>

      {result ? (
        <div
          className={`eligibility-result ${
            result.aligned
              ? "eligibility-result-aligned"
              : "eligibility-result-review"
          }`}
          ref={resultRef}
          tabIndex={-1}
        >
          <span className="mini-label">Questionnaire result</span>
          <h2>
            {result.aligned
              ? "You appear aligned to apply."
              : "Your answers may need further review."}
          </h2>
          {result.aligned ? (
            <p>
              Based on these answers, you appear aligned to submit an
              individual assistance application for the next award cycle.
            </p>
          ) : (
            <>
              <p>The following items may affect apparent eligibility:</p>
              <ul>
                {result.reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </>
          )}
          <p className="eligibility-disclaimer">
            This result is an informational pre-screen only. It is not a
            guarantee of eligibility, review, or funding.
          </p>
          <div className="button-row">
            <a
              className="button button-primary"
              href={grants.applicationUrl}
              target="_blank"
              rel="noreferrer"
            >
              Start application
            </a>
            <Link className="button button-quiet" href="/contact">
              Ask a question
            </Link>
          </div>
        </div>
      ) : null}
    </form>
  );
}
