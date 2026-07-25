import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { GrantSectionNav } from "../components/GrantSectionNav";
import { RecipientDirectory } from "../components/RecipientDirectory";

export const metadata: Metadata = {
  title: "Grant & Assistance History",
  description:
    "Search the Moayed Family Foundation's anonymized assistance history by year, focus area, and location."
};

export default function GrantRecipientsPage() {
  return (
    <>
      <GrantSectionNav />
      <PageHero
        eyebrow="Grant & assistance history"
        title="Past support, shared responsibly."
        intro="Search the Foundation's historical assistance records by year, focus area, and location. Organizational grantees can be added here as future grant cycles are completed."
      />
      <section className="content-section content-section-white">
        <div className="section-shell privacy-notice">
          <div>
            <p className="section-label">Privacy first</p>
            <h2>Individual recipients are intentionally anonymized.</h2>
          </div>
          <p>
            Historical records contain sensitive personal and immigration
            information. This public directory includes only safe, general
            information about the year and purpose of assistance. Names,
            addresses, birth dates, phone numbers, identification numbers, and
            immigration details are never published here.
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
