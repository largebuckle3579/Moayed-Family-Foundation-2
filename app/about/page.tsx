import type { Metadata } from "next";
import { CallToAction } from "../components/CallToAction";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn why Moayed Family Foundation was created and the values guiding its work with refugee and immigrant families.",
};

const values = [
  {
    title: "Listen first",
    text: "Every family arrives with a different history, set of strengths, and immediate needs. Meaningful support begins with understanding.",
  },
  {
    title: "Respond practically",
    text: "We focus on the real-life barriers between a new arrival and a stable future - housing, language, education, work, and essential services.",
  },
  {
    title: "Stay for the journey",
    text: "A referral is not the same as belonging. Our long-term aim is to help families build confidence and participate fully in community life.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the foundation"
        title="Welcome made practical."
        intro="Moayed Family Foundation was created from lived immigrant experience and a belief that families rebuilding their lives deserve dignity, clarity, and a fair chance to thrive."
      />

      <section className="content-section content-section-white">
        <div className="section-shell intro-grid">
          <p className="section-label">Our story</p>
          <div>
            <h2>Rooted in the experience of starting over.</h2>
            <p className="large-copy">
              The Foundation was shaped by immigrants who came to the United
              States from the Middle East as teenagers. They experienced the
              challenge of learning a new language, understanding unfamiliar
              systems, and building a life across cultures.
            </p>
            <p className="large-copy">
              That experience informs a simple promise: help people overcome
              immediate barriers while creating pathways toward self-sufficiency
              and community belonging. The Foundation&apos;s focus is the San
              Francisco Bay Area, where refugee and immigrant families continue
              to arrive ready to begin again.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">How we work</p>
              <h2>Human needs, not just systems.</h2>
            </div>
            <p>
              Our approach connects urgent help with the longer path toward
              education, work, confidence, and participation in community life.
            </p>
          </div>
          <div className="value-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section content-section-white">
        <div className="section-shell note-card">
          <div>
            <p className="section-label section-label-light">Our commitment</p>
            <h2>Useful support. Respectful relationships.</h2>
          </div>
          <div>
            <p>
              We believe help should preserve agency. That means meeting people
              with respect, making information easier to understand, and
              connecting each next step to a family&apos;s own goals.
            </p>
            <p>
              As the Foundation grows, we will update this site with verified
              program information, community partnerships, and outcomes.
            </p>
          </div>
        </div>
      </section>

      <CallToAction
        eyebrow="Take part"
        title="Help turn welcome into a real path forward."
        text="Bring your time, professional skills, community connections, or financial support to the work."
        primaryLabel="Ways to get involved"
        primaryHref="/get-involved"
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </>
  );
}
