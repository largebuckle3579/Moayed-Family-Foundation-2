import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Volunteer, partner, advocate, or contact Moayed Family Foundation for current donation options.",
};

const waysToHelp = [
  {
    number: "01",
    title: "Volunteer your skills",
    text: "Professional knowledge can make unfamiliar systems easier to navigate. We are interested in hearing from educators, mentors, tradespeople, service professionals, and community volunteers.",
  },
  {
    number: "02",
    title: "Build a partnership",
    text: "Schools, colleges, clinics, service providers, cultural organizations, and community groups can help connect families to trusted expertise and opportunity.",
  },
  {
    number: "03",
    title: "Create connection",
    text: "Help strengthen a welcoming local network through community gatherings, mentorship, and cross-cultural learning.",
  },
  {
    number: "04",
    title: "Support the work",
    text: "Financial support can help turn program plans into practical resources. Until online giving is available, contact us for current donation options.",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="Bring something useful to the table."
        intro="Time, professional knowledge, community relationships, and financial support can each help a family move from uncertainty toward a more stable future."
      />

      <section className="content-section content-section-white">
        <div className="section-shell intro-grid">
          <p className="section-label">Ways to help</p>
          <div>
            <h2>There is more than one way to make a difference.</h2>
            <p className="large-copy">
              The Foundation&apos;s program plan depends on people willing to
              share practical skills, trusted referrals, and community access.
              Tell us what you can offer, and we will explore whether it fits the
              work as it develops.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell">
          <div className="involvement-grid">
            {waysToHelp.map((way) => (
              <article className="involvement-card" key={way.number}>
                <span className="card-number">{way.number}</span>
                <h3>{way.title}</h3>
                <p>{way.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section content-section-white">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-label">A simple first step</p>
              <h2>Start with a conversation.</h2>
            </div>
            <p>
              We will respond with the most current information and explore a
              practical next step together.
            </p>
          </div>
          <ol className="timeline">
            <li>
              <span>01</span>
              <div>
                <h3>Send a short introduction</h3>
                <p>
                  Tell us whether you are interested in volunteering,
                  partnership, community support, or giving.
                </p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Share what you can offer</h3>
                <p>
                  Include the skills, resources, or connections you would like
                  to bring to the Foundation.
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Coordinate the right next step</h3>
                <p>
                  We will follow up with current needs and the best available
                  way to participate.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="content-section" id="donate">
        <div className="section-shell donation-panel">
          <div>
            <p className="section-label section-label-light">Donations</p>
            <h2>Online giving is coming later.</h2>
            <p>
              For now, email the Foundation and we will guide you through the
              current donation options. Please do not include card, bank, or
              other payment details in your email.
            </p>
          </div>
          <div className="donation-actions">
            <a
              className="button button-light"
              href="mailto:infomoayedfamilyfoundation@gmail.com?subject=Donation%20Inquiry&body=Hello%20Moayed%20Family%20Foundation%2C%0A%0AI%27m%20interested%20in%20learning%20about%20current%20donation%20options.%0A"
            >
              Contact us to donate
            </a>
            <small>infomoayedfamilyfoundation@gmail.com</small>
          </div>
        </div>
      </section>
    </>
  );
}
