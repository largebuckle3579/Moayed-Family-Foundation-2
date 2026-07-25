import type { Metadata } from "next";
import Link from "next/link";
import { GrantSectionNav } from "../../components/GrantSectionNav";

export const metadata: Metadata = {
  title: "Application Received",
  robots: { index: false, follow: false }
};

export default async function GrantConfirmationPage({
  searchParams
}: {
  searchParams: Promise<{ reference?: string }>;
}) {
  const { reference } = await searchParams;
  const safeReference =
    reference && /^MFF-\d{4}-[A-Z0-9]{6}$/.test(reference)
      ? reference
      : null;

  return (
    <>
      <GrantSectionNav />
      <section className="confirmation-page">
        <div className="section-shell confirmation-card">
          <span className="confirmation-mark" aria-hidden="true">
            ✓
          </span>
          <p className="eyebrow">Application received</p>
          <h1>Thank you for introducing your work.</h1>
          <p>
            The grant application was submitted to the Foundation&apos;s private
            review system. Keep the reference below for your records.
          </p>
          <div className="confirmation-reference">
            <span>Reference</span>
            <strong>{safeReference ?? "Provided after a valid submission"}</strong>
          </div>
          <p className="submission-note">
            Receipt is not a guarantee of eligibility, review, or funding. The
            Foundation may contact the primary contact if more information is
            needed.
          </p>
          <div className="button-row">
            <Link className="button button-primary" href="/grants">
              Return to grant overview
            </Link>
            <Link className="button button-quiet" href="/">
              Foundation home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
