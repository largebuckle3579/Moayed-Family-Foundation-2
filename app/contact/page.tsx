import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Moayed Family Foundation about programs, volunteering, partnerships, media, or donation options.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's start a useful conversation."
        intro="Reach out about programs, volunteering, partnerships, media, or current donation options. Email is the best way to begin."
      />

      <section className="content-section content-section-white">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">Direct contact</p>
              <h2>Choose the right inbox.</h2>
            </div>
            <p>
              A short note about why you are reaching out will help us respond
              with the most useful information.
            </p>
          </div>
          <div className="contact-grid">
            <article className="contact-card">
              <span className="mini-label">Foundation inquiries</span>
              <h3>Moayed Family Foundation</h3>
              <p>
                Programs, partnerships, volunteering, media, and donation
                information.
              </p>
              <a href="mailto:infomoayedfamilyfoundation@gmail.com">
                infomoayedfamilyfoundation@gmail.com
              </a>
            </article>
            <article className="contact-card">
              <span className="mini-label">Direct contact</span>
              <h3>Ali Moayed</h3>
              <p>For a direct conversation about the Foundation and its work.</p>
              <a href="mailto:alimoayed@msn.com">
                alimoayed@msn.com
              </a>
              <a href="tel:+14085154699">(408) 515-4699</a>
            </article>
          </div>
          <p className="contact-note">
            Please do not send bank, card, government identification, medical,
            or other sensitive personal information by email.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell note-card">
          <div>
            <p className="section-label section-label-light">Serving locally</p>
            <h2>Focused on the San Francisco Bay Area.</h2>
          </div>
          <div>
            <p>
              The Foundation&apos;s programs are centered on refugee and
              immigrant individuals and families in the Bay Area.
            </p>
            <p>
              Current service availability and partnership details may change
              as programs develop. Contact us for the latest information.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
