import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { GrantSectionNav } from "../components/GrantSectionNav";
import { RecipientDirectory } from "../components/RecipientDirectory";

export const metadata: Metadata = {
  title: "Recipient History",
  description:
    "Search Moayed Family Foundation recipients and view the amount, year, and purpose of each documented award."
};

export default function GrantRecipientsPage() {
  return (
    <>
      <GrantSectionNav />
      <PageHero
        eyebrow="Recipient history"
        title="Every documented recipient and award."
        intro="Search the Foundation's recipient records by name, year, or assistance type and see how much each person received and what the support was intended to address."
      />
      <section className="content-section content-section-white">
        <div className="section-shell privacy-notice">
          <div>
            <p className="section-label">Published record</p>
            <h2>Clear amounts, purposes, and dates.</h2>
          </div>
          <p>
            This directory publishes recipient names, assistance amounts,
            purposes, and time periods from the Foundation&apos;s records. It
            does not publish addresses, birth dates, phone numbers,
            identification numbers, immigration details, or other private
            information.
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
