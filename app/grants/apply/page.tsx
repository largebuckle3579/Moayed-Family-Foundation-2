import type { Metadata } from "next";
import grants from "@/data/grants.json";
import { PageHero } from "@/app/components/PageHero";
import { GrantInquiryForm } from "../components/GrantInquiryForm";
import { GrantSectionNav } from "../components/GrantSectionNav";

export const metadata: Metadata = {
  title: "Grant Application",
  description:
    "Submit a secure organizational grant application to the Moayed Family Foundation."
};

export default function GrantApplicationPage() {
  return (
    <>
      <GrantSectionNav />
      <PageHero
        eyebrow="Secure grant application"
        title="Make a clear, complete case for your work."
        intro="Tell the Foundation about your organization, the community need, how grant funds would be used, the outcomes you intend to achieve, and the timeline for delivering the work."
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
              <li>Requested amount and total project budget</li>
              <li>A specific explanation of how grant funds would be used</li>
              <li>Intended outcomes and how progress will be measured</li>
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
