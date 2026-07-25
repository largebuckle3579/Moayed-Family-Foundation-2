import type { Metadata } from "next";
import grants from "@/data/grants.json";
import { PageHero } from "@/app/components/PageHero";
import { GrantInquiryForm } from "../components/GrantInquiryForm";
import { GrantSectionNav } from "../components/GrantSectionNav";

export const metadata: Metadata = {
  title: "Grant Application",
  description:
    "Submit a secure organizational grant inquiry to the Moayed Family Foundation."
};

export default function GrantApplicationPage() {
  return (
    <>
      <GrantSectionNav />
      <PageHero
        eyebrow="Secure grant inquiry"
        title="Introduce your organization and proposed work."
        intro="This inquiry is stored on a secure server-side system. Review the current planning notice before submitting, and do not include unnecessary sensitive information."
      />
      <section className="content-section content-section-white">
        <div className="section-shell application-intro">
          <div>
            <p className="section-label">Before submitting</p>
            <h2>{grants.programStatus}</h2>
          </div>
          <p>{grants.notice}</p>
        </div>
      </section>
      <section className="content-section">
        <div className="section-shell application-layout">
          <aside className="application-aside">
            <p className="section-label">What you will need</p>
            <ul>
              <li>Organization and nonprofit-status information</li>
              <li>Primary contact details</li>
              <li>Requested amount and project description</li>
              <li>Population, location, and project timeline</li>
              <li>Optional PDF or Word supporting documents</li>
            </ul>
            <p>
              Your answers are sent directly to private server-side storage.
              They are not saved in your browser.
            </p>
          </aside>
          <GrantInquiryForm />
        </div>
      </section>
    </>
  );
}
