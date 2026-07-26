import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { GrantSectionNav } from "../components/GrantSectionNav";
import { RecipientDirectory } from "../components/RecipientDirectory";

export const metadata: Metadata = {
  title: "Recipient History",
  description:
    "Search the Moayed Family Foundation's abbreviated recipient history and view the amount, year, and purpose of each documented award."
};

export default function GrantRecipientsPage() {
  return (
    <>
      <GrantSectionNav />
      <PageHero
        eyebrow="Recipient history"
        title="Every documented award, with names abbreviated."
        intro="Search the Foundation's recipient records by first name and last initial, year, or assistance type, and see the amount and purpose of each award."
      />
      <section className="content-section content-section-white">
        <div className="section-shell privacy-notice">
          <div>
            <p className="section-label">Published record</p>
            <h2>Clear amounts, purposes, and dates.</h2>
          </div>
          <p>
            To reduce unnecessary exposure, this directory shows only each
            recipient&apos;s first name and last initial. It also publishes
            assistance amounts, purposes, and time periods from the
            Foundation&apos;s records, but no addresses, birth dates, phone
            numbers, identification numbers, immigration details, or other
            private information.
          </p>
        </div>
        <div className="section-shell consent-note">
          <strong>Recipient privacy standard</strong>
          <p>
            The Foundation&apos;s policy is to publish names and personal
            stories only with informed permission. Consent is optional, does
            not affect eligibility or funding, and may be withdrawn for future
            publication by contacting the Foundation.
          </p>
        </div>
      </section>
      <section className="content-section">
        <div className="section-shell">
          <RecipientDirectory />
        </div>
      </section>
    </>
  );
}
