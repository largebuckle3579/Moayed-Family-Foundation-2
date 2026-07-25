import type { Metadata } from "next";
import Link from "next/link";
import grants from "@/data/grants.json";
import { DeadlineList } from "./components/DeadlineList";
import { GrantSectionNav } from "./components/GrantSectionNav";

export const metadata: Metadata = {
  title: "Grants",
  description:
    "Review grant eligibility, funding priorities, required materials, deadlines, and the application process for Moayed Family Foundation organizational grants."
};

export default function GrantsPage() {
  return (
    <>
      <GrantSectionNav />
      <section className="grant-hero">
        <div className="section-shell grant-hero-grid">
          <div>
            <p className="eyebrow">Organizational grants</p>
            <h1>Practical support for work that builds belonging.</h1>
            <p className="hero-lead">
              The Moayed Family Foundation accepts preliminary grant
              applications from eligible nonprofit organizations and fiscally
              sponsored projects serving refugee and immigrant families.
            </p>
            <div className="button-row">
              <Link className="button button-primary" href="/grants/apply">
                Start application
                <span aria-hidden="true">↗</span>
              </Link>
              <Link
                className="button button-quiet"
                href="/grants/eligibility"
              >
                Check eligibility first
              </Link>
            </div>
          </div>
          <aside className="grant-status-panel">
            <span className="mini-label">Current status</span>
            <strong>{grants.programStatus}</strong>
            <p>{grants.notice}</p>
            <span className="grant-updated">
              Framework updated{" "}
              {new Intl.DateTimeFormat("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric"
              }).format(new Date(`${grants.lastUpdated}T12:00:00`))}
            </span>
          </aside>
        </div>
      </section>

      <section className="content-section content-section-white" id="eligibility">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">Eligibility requirements</p>
              <h2>Who the grant program is designed for.</h2>
            </div>
            <p>
              These requirements form the current planning framework. A
              questionnaire result or submitted application does not guarantee
              funding.
            </p>
          </div>
          <ol className="requirement-list">
            {grants.eligibilityRequirements.map((requirement, index) => (
              <li key={requirement}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{requirement}</p>
              </li>
            ))}
          </ol>
          <Link
            className="text-link grant-inline-link"
            href="/grants/eligibility"
          >
            Take the eligibility questionnaire{" "}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">Funding priorities</p>
              <h2>Mission-aligned areas of work.</h2>
            </div>
            <p>
              Strong inquiries clearly connect the proposed project, population
              served, and requested support to one or more priorities.
            </p>
          </div>
          <div className="grant-priority-grid">
            {grants.fundingPriorities.map((priority, index) => (
              <article className="grant-priority-card" key={priority.id}>
                <span className="card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{priority.label}</h3>
                <p>{priority.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section content-section-white" id="deadlines">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">Application deadlines</p>
              <h2>Dates with a clear status.</h2>
            </div>
            <p>
              Once dates are entered in the central grant data file, each cycle
              automatically displays as upcoming, open, or closed and activates
              its calendar link.
            </p>
          </div>
          <DeadlineList deadlines={grants.deadlines} />
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell materials-review-grid">
          <div>
            <p className="section-label">Required materials</p>
            <h2>Prepare once. Submit clearly.</h2>
            <ul className="materials-list">
              {grants.requiredMaterials.map((material) => (
                <li key={material}>{material}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="section-label">Review process</p>
            <ol className="review-list">
              {grants.reviewProcess.map((step) => (
                <li key={step.step}>
                  <span>{step.step}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="content-section content-section-white">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">Frequently asked questions</p>
              <h2>Helpful answers before you begin.</h2>
            </div>
          </div>
          <div className="faq-list">
            {grants.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="callout-section">
        <div className="section-shell callout-card">
          <div className="callout-copy">
            <p className="section-label">Ready to introduce your work?</p>
            <h2>Submit a complete grant application.</h2>
            <p>
              Explain the need, proposed work, intended use of funds, expected
              outcomes, budget, and timeline. Upload only the materials needed
              to evaluate the request.
            </p>
          </div>
          <div className="callout-actions">
            <Link className="button button-primary" href="/grants/apply">
              Start application
            </Link>
            <Link
              className="button button-outline"
              href="/grants/recipients"
            >
              View recipient history
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
