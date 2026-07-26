import type { Metadata } from "next";
import impact from "@/data/impact.json";
import { CallToAction } from "../components/CallToAction";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Review documented recipient support and public filing context for the Moayed Family Foundation.",
};

const outcomes = [
  {
    number: "01",
    title: "Stability",
    text: "Families have a safer foundation from which to make decisions and plan their next steps.",
  },
  {
    number: "02",
    title: "Participation",
    text: "Language, school, and service barriers become easier to navigate with the right support.",
  },
  {
    number: "03",
    title: "Independence",
    text: "Education, job skills, and trusted guidance create stronger pathways toward self-sufficiency.",
  },
  {
    number: "04",
    title: "Belonging",
    text: "Families build confidence, relationships, and a deeper connection to community life.",
  },
];

const reporting = [
  {
    number: "A",
    title: "Verified reach",
    text: "Program participation reported within a clear time period and with a plain-language definition.",
  },
  {
    number: "B",
    title: "Meaningful outcomes",
    text: "Results connected to stability, education, employment, access, and community participation.",
  },
  {
    number: "C",
    title: "Community stories",
    text: "Stories shared only with care, consent, and respect for the privacy of the people involved.",
  },
  {
    number: "D",
    title: "What we learned",
    text: "Honest reflection on what worked, what changed, and where the Foundation needs to improve.",
  },
];

export default function ImpactPage() {
  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  });

  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="Documented support, with the context behind it."
        intro="The figures below combine the Foundation's recipient workbook with public IRS-sourced filing information. Internal assistance and public filing figures are shown separately to avoid double counting."
      />

      <section className="content-section content-section-white">
        <div className="section-shell intro-grid">
          <p className="section-label">Recorded impact</p>
          <div>
            <h2>Real recipients. Reconciled payment schedules.</h2>
            <p className="large-copy">
              From 2019 through 2026, the Foundation&apos;s records document{" "}
              {impact.internalRecords.peopleSupported} people receiving{" "}
              {currency.format(impact.internalRecords.totalAssistance)} across{" "}
              {impact.internalRecords.assistanceRecords} housing and legal
              assistance records.
            </p>
            <p className="large-copy">
              One person received both housing and legal support, so the number
              of assistance records is one higher than the number of individual
              recipients.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell">
          <div className="impact-stat-grid">
            <article>
              <strong>{impact.internalRecords.peopleSupported}</strong>
              <span>People supported</span>
              <p>Unique recipients listed in the Foundation workbook.</p>
            </article>
            <article>
              <strong>
                {currency.format(impact.internalRecords.totalAssistance)}
              </strong>
              <span>Total documented support</span>
              <p>Calculated from each listed payment and assistance period.</p>
            </article>
            <article>
              <strong>{impact.internalRecords.housingAwards}</strong>
              <span>Housing awards</span>
              <p>
                {currency.format(impact.internalRecords.housingAmount)} in
                short-term housing support.
              </p>
            </article>
            <article>
              <strong>{impact.internalRecords.legalAwards}</strong>
              <span>Legal-assistance awards</span>
              <p>
                {currency.format(impact.internalRecords.legalAmount)} in
                legal-service support.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">How we define impact</p>
              <h2>Four signs of forward movement.</h2>
            </div>
            <p>
              Impact is more than activity. We will look for meaningful changes
              in a family&apos;s ability to navigate life, pursue opportunity,
              and feel connected.
            </p>
          </div>
          <div className="impact-grid">
            {outcomes.map((outcome) => (
              <article className="impact-card" key={outcome.number}>
                <span className="card-number">{outcome.number}</span>
                <h3>{outcome.title}</h3>
                <p>{outcome.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section content-section-white">
        <div className="section-shell recipient-story">
          <div>
            <p className="section-label">Recipient perspective</p>
            <h2>A smoother transition and a sense of support.</h2>
          </div>
          <figure>
            <blockquote>
              Simran shared that he was very happy with the support he received
              and felt that the entire process went smoothly. He credited the
              Moayed Family Foundation with helping make his transition to the
              United States easier and encouraged the Foundation to continue
              its work.
            </blockquote>
            <figcaption>
              Simran B. <span>Foundation recipient</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="content-section content-section-white">
        <div className="section-shell public-record-layout">
          <div>
            <p className="section-label">Public filing context</p>
            <h2>IRS-sourced information, kept separate.</h2>
            <p className="large-copy">
              Public records identify the Foundation as EIN{" "}
              {impact.publicRecord.ein}, tax-exempt since{" "}
              {impact.publicRecord.taxExemptSince}. Its{" "}
              {impact.publicRecord.filingYear} Form 990-PF reported{" "}
              {currency.format(
                impact.publicRecord.charitableActivityExpenses
              )}{" "}
              in direct charitable activity expenses and{" "}
              {currency.format(impact.publicRecord.totalAssets)} in year-end
              assets.
            </p>
            <p>{impact.publicRecord.note}</p>
          </div>
          <aside className="source-panel">
            <span className="mini-label">Research sources</span>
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

      <section className="content-section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">How we will keep reporting</p>
              <h2>Numbers with definitions.</h2>
            </div>
            <p>
              Future updates will continue to show what happened, over what
              period, how totals were calculated, and which source supports
              each figure.
            </p>
          </div>
          <div className="reporting-list">
            {reporting.map((item) => (
              <article className="reporting-item" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        eyebrow="Grow with us"
        title="Help build the next chapter of this work."
        text="Community partners, volunteers, and supporters can help expand the Foundation's practical assistance and measurable progress."
        primaryLabel="Get involved"
        primaryHref="/get-involved"
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </>
  );
}
