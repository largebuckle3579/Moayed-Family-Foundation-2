import type { Metadata } from "next";
import Link from "next/link";
import grants from "@/data/grants.json";
import { GrantSectionNav } from "../../components/GrantSectionNav";

export const metadata: Metadata = {
  title: "Application System Updated",
  robots: { index: false, follow: false }
};

export default function GrantConfirmationPage() {
  return (
    <>
      <GrantSectionNav />
      <section className="confirmation-page">
        <div className="section-shell confirmation-card">
          <p className="eyebrow">Application system updated</p>
          <h1>Individual applications now use the official Google Form.</h1>
          <p>
            The Foundation no longer accepts applications through the previous
            website form. Use the official individual assistance application
            for the current award cycle.
          </p>
          <div className="button-row">
            <a
              className="button button-primary"
              href={grants.applicationUrl}
              target="_blank"
              rel="noreferrer"
            >
              Start application
            </a>
            <Link className="button button-quiet" href="/grants">
              Return to award overview
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
