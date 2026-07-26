import type { Metadata } from "next";
import impact from "@/data/impact.json";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = {
  title: "Transparency & Privacy",
  description:
    "Review the Moayed Family Foundation's public-record information, reporting approach, applicant privacy practices, and recipient consent standard."
};

const privacyPractices = [
  {
    title: "Information we collect",
    text: "Application information is limited to what the Foundation needs to understand the applicant, the requested amount, the intended use of funds, the people served, the timeframe, and any supporting context requested in the official form."
  },
  {
    title: "How information is used",
    text: "Information is used to assess eligibility, compare applications within an award cycle, communicate with applicants, administer approved assistance, maintain required records, and improve the program."
  },
  {
    title: "Who may access it",
    text: "Application information is intended only for authorized Foundation reviewers and service providers needed to administer the application system. The Foundation does not sell applicant information."
  },
  {
    title: "What applicants should not send",
    text: "Applicants should not submit Social Security numbers, passwords, complete bank or card details, or other sensitive information unless the Foundation specifically establishes a secure and necessary process for it."
  },
  {
    title: "Retention and requests",
    text: "Records are retained only as reasonably needed for review, administration, reporting, and legal obligations. Applicants may contact the Foundation to request a correction or ask about deletion, subject to any recordkeeping requirements."
  }
];

const consentStandards = [
  "Consent to publish a name, image, quote, or personal story is optional and separate from an application or funding decision.",
  "The Foundation uses a first name and last initial by default unless a recipient knowingly approves another form of attribution.",
  "Published stories exclude unnecessary immigration, medical, financial, identification, and contact information.",
  "A recipient may withdraw consent for future use. The Foundation will make reasonable efforts to remove the material from pages it controls.",
  "Declining publicity or withdrawing consent does not affect eligibility for current or future assistance."
];

export default function TransparencyPage() {
  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  });

  return (
    <>
      <PageHero
        eyebrow="Transparency & privacy"
        title="Public information, explained plainly."
        intro="The Foundation separates verified public records, internal assistance totals, applicant privacy practices, and recipient stories so visitors can understand where information comes from and how it is handled."
      />

      <section className="content-section content-section-white">
        <div className="section-shell transparency-facts">
          <article>
            <span className="mini-label">Legal name</span>
            <strong>Moayed Family Foundation, Inc.</strong>
          </article>
          <article>
            <span className="mini-label">Employer ID</span>
            <strong>{impact.publicRecord.ein}</strong>
          </article>
          <article>
            <span className="mini-label">Tax-exempt since</span>
            <strong>{impact.publicRecord.taxExemptSince}</strong>
          </article>
          <article>
            <span className="mini-label">Foundation contact</span>
            <strong>Ali Moayed</strong>
          </article>
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell transparency-grid">
          <div>
            <p className="section-label">Formation and purpose</p>
            <h2>Organized for charitable assistance.</h2>
            <p className="large-copy">
              The Foundation&apos;s IRS Form 1023 describes a charitable
              purpose centered on helping refugees and immigrants overcome
              practical barriers and build stable lives in their communities.
              It identifies housing, language learning, job training, legal
              help, mental-health support, school and college navigation, and
              community understanding as areas of service.
            </p>
            <p>
              The formation filing identifies Ali Moayed as a director and
              authorized representative. The website does not publish the
              complete filing because historical filings may contain personal
              addresses, signatures, and other information that should not be
              distributed unnecessarily.
            </p>
          </div>
          <aside className="transparency-record-card">
            <span className="mini-label">
              {impact.publicRecord.filingYear} public filing context
            </span>
            <dl>
              <div>
                <dt>Direct charitable activity expenses</dt>
                <dd>
                  {currency.format(
                    impact.publicRecord.charitableActivityExpenses
                  )}
                </dd>
              </div>
              <div>
                <dt>Year-end assets</dt>
                <dd>{currency.format(impact.publicRecord.totalAssets)}</dd>
              </div>
            </dl>
            <p>{impact.publicRecord.note}</p>
            {impact.publicRecord.sources.map((source) => (
              <a
                href={source.url}
                key={source.url}
                target="_blank"
                rel="noreferrer"
              >
                {source.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </aside>
        </div>
      </section>

      <section className="content-section content-section-white" id="privacy">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">Applicant privacy</p>
              <h2>Use information carefully and only as needed.</h2>
            </div>
            <p>
              The official application is hosted by Google Forms. Information
              submitted there is also subject to Google&apos;s service and
              privacy practices.
            </p>
          </div>
          <div className="policy-grid">
            {privacyPractices.map((practice) => (
              <article key={practice.title}>
                <h3>{practice.title}</h3>
                <p>{practice.text}</p>
              </article>
            ))}
          </div>
          <a
            className="text-link policy-link"
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer"
          >
            Review Google&apos;s privacy policy
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="content-section" id="recipient-consent">
        <div className="section-shell transparency-grid">
          <div>
            <p className="section-label">Recipient consent</p>
            <h2>Dignity comes before publicity.</h2>
            <p className="large-copy">
              Receiving assistance never requires someone to become a public
              story. Any public attribution should be informed, specific, and
              freely given.
            </p>
          </div>
          <ol className="consent-standard-list">
            {consentStandards.map((standard, index) => (
              <li key={standard}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{standard}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="callout-section">
        <div className="section-shell callout-card">
          <div className="callout-copy">
            <p className="section-label">Questions or requests</p>
            <h2>Contact the Foundation about your information.</h2>
            <p>
              Ask about an application record, request a correction, or discuss
              recipient consent and publication preferences.
            </p>
          </div>
          <div className="callout-actions">
            <a
              className="button button-primary"
              href="mailto:infomoayedfamilyfoundation@gmail.com?subject=Privacy%20or%20Record%20Request"
            >
              Email the Foundation
            </a>
            <a className="button button-outline" href="tel:+14085154699">
              Call (408) 515-4699
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
