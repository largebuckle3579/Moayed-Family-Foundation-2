import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { EligibilityQuestionnaire } from "../components/EligibilityQuestionnaire";
import { GrantSectionNav } from "../components/GrantSectionNav";

export const metadata: Metadata = {
  title: "Grant Eligibility Questionnaire",
  description:
    "Use the Moayed Family Foundation grant eligibility questionnaire to check initial alignment before submitting an organizational grant application."
};

export default function GrantEligibilityPage() {
  return (
    <>
      <GrantSectionNav />
      <PageHero
        eyebrow="Grant eligibility questionnaire"
        title="See whether your project appears aligned."
        intro="Answer six short questions about nonprofit status, geography, program category, request amount, population served, and project timing."
      />
      <section className="content-section content-section-white">
        <div className="section-shell questionnaire-layout">
          <aside className="questionnaire-aside">
            <p className="section-label">Before you begin</p>
            <h2>A useful first screen, not a funding decision.</h2>
            <p>
              The questionnaire compares your answers with the Foundation&apos;s
              current planning framework. It does not save or transmit your
              answers.
            </p>
          </aside>
          <EligibilityQuestionnaire />
        </div>
      </section>
    </>
  );
}
