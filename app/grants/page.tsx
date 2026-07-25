import type { Metadata } from "next";
import Link from "next/link";
import grants from "@/data/grants.json";
import { DeadlineList } from "./components/DeadlineList";
import { GrantSectionNav } from "./components/GrantSectionNav";

export const metadata: Metadata = {
  title: "Individual Assistance Awards",
  description:
    "Review eligibility, funding priorities, application dates, and the selection process for Moayed Family Foundation individual assistance awards."
};

export default function GrantsPage() {
  return (
    <>
      <GrantSectionNav />
      <section className="grant-hero">
        <div className="section-shell grant-hero-grid">
          <div>
            <p className="eyebrow">Individual assistance awards</p>
            <h1>Practical support for a more stable path forward.</h1>
            <p className="hero-lead">
              Individuals may apply for help with a specific need or goal.
              Applicants explain their circumstances, how much they are
              requesting, and exactly how the funds would be used.
            </p>
            <div className="button-row">
              <a
                className="button button-primary"
                href={grants.applicationUrl}
                target="_blank"
                rel="noreferrer"
              >
                Start application
                <span aria-hidden="true">↗</span>
              </a>
              <Link className="button button-quiet" href="/grants/eligibility">
                Check eligibility first
              </Link>
            </div>
          </div>
          <aside className="grant-status-panel">
            <span className="mini-label">Current status</span>
            <strong>{grants.programStatus}</strong>
            <p>{grants.notice}</p>
            <span className="grant-updated">
              Program updated{" "}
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
              <h2>Who the award program is designed for.</h2>
            </div>
            <p>
              The program accepts applications from individuals only. A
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
          <Link className="text-link grant-inline-link" href="/grants/eligibility">
            Take the eligibility questionnaire <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">Funding priorities</p>
              <h2>Needs the Foundation may consider.</h2>
            </div>
            <p>
              Strong applications connect a specific need, requested amount,
              intended use, and realistic timeframe to one of these priorities.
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
              <h2>Dates for each award cycle.</h2>
            </div>
            <p>
              Each cycle is automatically labeled upcoming, open, or closed as
              dates are published.
            </p>
          </div>
          <DeadlineList deadlines={grants.deadlines} />
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell materials-review-grid">
          <div>
            <p className="section-label">What to prepare</p>
            <h2>Explain the need clearly.</h2>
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
            <p className="section-label">Ready to apply?</p>
            <h2>Tell us what support would make possible.</h2>
            <p>
              Share your circumstances, the amount requested, your intended
              use of the funds, and the change the assistance could help you
              achieve.
            </p>
          </div>
          <div className="callout-actions">
            <a
              className="button button-primary"
              href={grants.applicationUrl}
              target="_blank"
              rel="noreferrer"
            >
              Start application
            </a>
            <Link className="button button-outline" href="/grants/recipients">
              View recipient history
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
