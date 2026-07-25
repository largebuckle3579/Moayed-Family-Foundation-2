"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import grants from "@/data/grants.json";

type Answers = {
  nonprofitStatus: string;
  geography: string;
  category: string;
  amount: string;
  targetPopulation: string;
  startDate: string;
  endDate: string;
};

const initialAnswers: Answers = {
  nonprofitStatus: "",
  geography: "",
  category: "",
  amount: "",
  targetPopulation: "",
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
    if (
      !["501c3", "fiscal-sponsor"].includes(answers.nonprofitStatus)
    ) {
      reasons.push(
        "The current framework requires 501(c)(3) status or an eligible nonprofit fiscal sponsor."
      );
    }
    if (answers.geography !== "bay-area") {
      reasons.push(
        "The current framework prioritizes projects serving the San Francisco Bay Area."
      );
    }
    if (answers.targetPopulation !== "yes") {
      reasons.push(
        "The proposed work should primarily serve refugee or immigrant families."
      );
    }
    if (answers.category === "other") {
      reasons.push(
        "The selected program category is outside the currently published priorities and may need clarification."
      );
    }

    setResult({ aligned: reasons.length === 0, reasons });
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  return (
    <form className="questionnaire-form" onSubmit={handleSubmit} noValidate>
      <fieldset aria-invalid={Boolean(errors.nonprofitStatus)}>
        <legend>1. What is your organization&apos;s nonprofit status?</legend>
        <div className="radio-grid">
          {[
            ["501c3", "IRS-recognized 501(c)(3) public charity"],
            ["fiscal-sponsor", "Applying through a nonprofit fiscal sponsor"],
            ["pending", "IRS application pending"],
            ["none", "No nonprofit status or fiscal sponsor"]
          ].map(([value, label]) => (
            <label key={value}>
              <input
                type="radio"
                name="nonprofitStatus"
                value={value}
                checked={answers.nonprofitStatus === value}
                onChange={(event) =>
                  update("nonprofitStatus", event.target.value)
                }
                aria-describedby={
                  errors.nonprofitStatus ? "nonprofitStatus-error" : undefined
                }
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <FieldError
          id="nonprofitStatus-error"
          message={errors.nonprofitStatus}
        />
      </fieldset>

      <fieldset aria-invalid={Boolean(errors.geography)}>
        <legend>2. Where will the proposed project primarily operate?</legend>
        <div className="radio-grid">
          {[
            ["bay-area", "San Francisco Bay Area"],
            ["california", "Elsewhere in California"],
            ["national", "Multiple states or nationwide"],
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
          3. Which funding priority best matches the project?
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
          <option value="other">Another charitable program area</option>
        </select>
        <FieldError id="category-error" message={errors.category} />
      </div>

      <div className="form-field">
        <label htmlFor="questionnaire-amount">
          4. What amount do you expect to request?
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
          No published minimum or maximum is currently available.
        </span>
        <FieldError id="amount-error" message={errors.amount} />
      </div>

      <fieldset aria-invalid={Boolean(errors.targetPopulation)}>
        <legend>
          5. Will the project primarily serve refugee or immigrant families?
        </legend>
        <div className="radio-grid radio-grid-compact">
          {[
            ["yes", "Yes"],
            ["partly", "Partly"],
            ["no", "No"]
          ].map(([value, label]) => (
            <label key={value}>
              <input
                type="radio"
                name="targetPopulation"
                value={value}
                checked={answers.targetPopulation === value}
                onChange={(event) =>
                  update("targetPopulation", event.target.value)
                }
                aria-describedby={
                  errors.targetPopulation
                    ? "targetPopulation-error"
                    : undefined
                }
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <FieldError
          id="targetPopulation-error"
          message={errors.targetPopulation}
        />
      </fieldset>

      <div className="date-field-grid">
        <div className="form-field">
          <label htmlFor="questionnaire-start">6. Project start date</label>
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
          <label htmlFor="questionnaire-end">Project end date</label>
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
              ? "Your organization appears aligned."
              : "The project may need further review."}
          </h2>
          {result.aligned ? (
            <p>
              Based on these answers, the organization appears eligible to
              submit an application under the current framework.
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
            <Link className="button button-primary" href="/grants/apply">
              Start application
            </Link>
            <Link className="button button-quiet" href="/contact">
              Ask a question
            </Link>
          </div>
        </div>
      ) : null}
    </form>
  );
}
