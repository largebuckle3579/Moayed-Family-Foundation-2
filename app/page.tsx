import type { Metadata } from "next";
import Link from "next/link";
import impact from "@/data/impact.json";
import { CallToAction } from "./components/CallToAction";

export const metadata: Metadata = {
  title: "A Stronger Beginning",
  description:
    "Supporting refugee and immigrant families in the San Francisco Bay Area with practical pathways toward stability, independence, and belonging.",
};

const pathways = [
  {
    number: "01",
    title: "Find stability",
    text: "Support around short-term housing, meals, and the practical needs that make a new beginning possible.",
  },
  {
    number: "02",
    title: "Build confidence",
    text: "English learning, school navigation, and educational pathways designed to reduce everyday barriers.",
  },
  {
    number: "03",
    title: "Move toward independence",
    text: "Job readiness, skills training, certification support, and trusted referrals for essential services.",
  },
  {
    number: "04",
    title: "Grow belonging",
    text: "Community connection and wellbeing support that help families feel at home in the places they now live.",
  },
];

export default function Home() {
  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  });

  return (
    <>
      <section className="hero section-shell">
        <div className="hero-copy">
          <p className="eyebrow">San Francisco Bay Area</p>
          <h1>A stronger beginning starts with belonging.</h1>
          <p className="hero-lead">
            Moayed Family Foundation supports refugee and immigrant families as
            they navigate the practical steps of rebuilding their lives - from
            housing and language to education, work, and community connection.
          </p>
          <div className="button-row">
            <Link className="button button-primary" href="/what-we-do">
              Explore our work
              <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-quiet" href="/get-involved">
              Help a family move forward
            </Link>
          </div>
          <div className="trust-row" aria-label="Foundation approach">
            <span>Family-centered</span>
            <span>Practical support</span>
            <span>Built for the long term</span>
          </div>
        </div>

        <div className="hero-panel" aria-label="A practical pathway forward">
          <div className="hero-panel-top">
            <span className="mini-label">Our approach</span>
            <span className="panel-mark" aria-hidden="true">
              M
            </span>
          </div>
          <h2>A practical pathway forward.</h2>
          <ol className="pathway-list">
            <li>
              <span>01</span>
              <strong>Stability</strong>
            </li>
            <li>
              <span>02</span>
              <strong>Confidence</strong>
            </li>
            <li>
              <span>03</span>
              <strong>Independence</strong>
            </li>
            <li>
              <span>04</span>
              <strong>Belonging</strong>
            </li>
          </ol>
        </div>
      </section>

      <section className="statement-section">
        <div className="section-shell statement-grid">
          <p className="section-label">Why we exist</p>
          <div>
            <h2 className="statement">
              A new country should not mean facing every challenge alone.
            </h2>
            <p className="large-copy">
              The Foundation was shaped by lived immigrant experience and a
              clear idea: welcome becomes meaningful when it comes with
              practical help. We aim to make complicated systems easier to
              navigate and opportunity easier to reach.
            </p>
            <Link className="text-link" href="/about">
              Read our story <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="pathways-section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">What we do</p>
              <h2>Support for the whole journey.</h2>
            </div>
            <p>
              Our program areas follow the real sequence of rebuilding - meeting
              urgent needs first, then opening pathways to participation and
              independence.
            </p>
          </div>
          <div className="pathway-card-grid">
            {pathways.map((pathway) => (
              <article className="pathway-card" key={pathway.number}>
                <span className="card-number">{pathway.number}</span>
                <h3>{pathway.title}</h3>
                <p>{pathway.text}</p>
              </article>
            ))}
          </div>
          <Link className="button button-outline section-button" href="/what-we-do">
            See all program areas
          </Link>
        </div>
      </section>

      <section className="impact-preview">
        <div className="section-shell impact-preview-grid">
          <div className="impact-metric-board" aria-label="Documented impact">
            <div>
              <strong>{impact.internalRecords.peopleSupported}</strong>
              <span>people supported</span>
            </div>
            <div>
              <strong>
                {currency.format(impact.internalRecords.totalAssistance)}
              </strong>
              <span>documented assistance</span>
            </div>
            <div>
              <strong>{impact.internalRecords.housingAwards}</strong>
              <span>housing awards</span>
            </div>
            <div>
              <strong>{impact.internalRecords.legalAwards}</strong>
              <span>legal-assistance awards</span>
            </div>
          </div>
          <div className="impact-preview-copy">
            <p className="section-label section-label-light">Our impact</p>
            <h2>Documented support, shared clearly.</h2>
            <p>
              Foundation records document{" "}
              {impact.internalRecords.assistanceRecords} assistance awards
              between 2019 and 2026, including short-term housing and legal
              support. Public IRS-sourced records also confirm the Foundation
              has been tax-exempt since {impact.publicRecord.taxExemptSince}.
            </p>
            <Link className="text-link text-link-light" href="/impact">
              Review the numbers and methodology{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <CallToAction
        eyebrow="Join the work"
        title="A thoughtful first step can change the direction of a family's journey."
        text="Volunteer, explore a partnership, or contact us for current ways to give."
        primaryLabel="Get involved"
        primaryHref="/get-involved"
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </>
  );
}
