import type { Metadata } from "next";
import grants from "@/data/grants.json";
import { PageHero } from "@/app/components/PageHero";
import { GrantSectionNav } from "../components/GrantSectionNav";

export const metadata: Metadata = {
  title: "Individual Assistance Application",
  description:
    "Apply for a Moayed Family Foundation individual assistance award through the official application form."
};

export default function GrantApplicationPage() {
  return (
    <>
      <GrantSectionNav />
      <PageHero
        eyebrow="Individual assistance application"
        title="Tell us what support would help you move forward."
        intro="The application asks about your circumstances, the amount you are requesting, how you intend to use the funds, who would benefit, and the timeframe for your need."
      />
      <section className="content-section content-section-white">
        <div className="section-shell application-layout">
          <aside className="application-aside">
            <p className="section-label">What to prepare</p>
            <ul>
              {grants.requiredMaterials.map((material) => (
                <li key={material}>{material}</li>
              ))}
            </ul>
            <p>
              Applications are for individuals only. Do not submit on behalf
              of an organization, nonprofit, company, or business.
            </p>
          </aside>
          <div className="grant-status-panel">
            <span className="mini-label">Official application</span>
            <h2>Moayed Family Foundation Assistance Application</h2>
            <p>
              The official application is hosted in Google Forms and opens in
              a new tab. Please provide only the information requested and do
              not include unnecessary sensitive information.
            </p>
            <a
              className="button button-primary"
              href={grants.applicationUrl}
              target="_blank"
              rel="noreferrer"
            >
              Start application
              <span aria-hidden="true">↗</span>
            </a>
            <p className="submission-note">
              Submission does not guarantee eligibility, review, or funding.
              Recipients are selected after applications are reviewed for the
              award cycle.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
