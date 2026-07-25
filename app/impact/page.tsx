import type { Metadata } from "next";
import { CallToAction } from "../components/CallToAction";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "See how Moayed Family Foundation defines impact and how verified program results will be reported as the work grows.",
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
  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="Progress deserves honest context."
        intro="We are building the Foundation's impact practice alongside its programs. This page explains what we aim to change now and will hold verified results as they become available."
      />

      <section className="content-section content-section-white">
        <div className="section-shell intro-grid">
          <p className="section-label">Where we are</p>
          <div>
            <h2>No placeholder numbers. No inflated claims.</h2>
            <p className="large-copy">
              The Foundation does not yet have verified impact figures or
              published participant stories ready for this website. Rather than
              fill that space with estimates, we are beginning with the outcomes
              the work is designed to support.
            </p>
            <p className="large-copy">
              As programs develop, this page will be updated with real dates,
              definitions, results, and context.
            </p>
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
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">What we will report</p>
              <h2>Numbers with meaning.</h2>
            </div>
            <p>
              Future updates will be designed to help visitors understand what
              happened, over what period, and why it matters.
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
        text="Community partners, volunteers, and supporters can help turn the Foundation's program direction into measurable progress."
        primaryLabel="Get involved"
        primaryHref="/get-involved"
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </>
  );
}
