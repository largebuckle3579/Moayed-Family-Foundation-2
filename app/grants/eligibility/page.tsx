import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { EligibilityQuestionnaire } from "../components/EligibilityQuestionnaire";
import { GrantSectionNav } from "../components/GrantSectionNav";

export const metadata: Metadata = {
  title: "Individual Award Eligibility Questionnaire",
  description:
    "Use the Moayed Family Foundation questionnaire to check initial alignment before submitting an individual assistance application."
};

export default function GrantEligibilityPage() {
  return (
    <>
      <GrantSectionNav />
      <PageHero
        eyebrow="Individual award eligibility"
        title="See whether your request appears aligned."
        intro="Answer six short questions about who is applying, your connection to the community served, location, intended use, request amount, and timing."
      />
      <section className="content-section content-section-white">
        <div className="section-shell questionnaire-layout">
          <aside className="questionnaire-aside">
            <p className="section-label">Before you begin</p>
            <h2>A useful first screen, not a funding decision.</h2>
            <p>
              The questionnaire compares your answers with the Foundation&apos;s
              current individual award framework. It does not save or transmit
              your answers.
            </p>
          </aside>
          <EligibilityQuestionnaire />
        </div>
      </section>
    </>
  );
}
