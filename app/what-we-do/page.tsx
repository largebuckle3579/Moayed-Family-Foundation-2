import type { Metadata } from "next";
import { CallToAction } from "../components/CallToAction";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "Explore Moayed Family Foundation's program areas: stability, language and education, job readiness, essential services, wellbeing, and belonging.",
};

const programs = [
  {
    kicker: "Immediate needs",
    title: "Housing & basic stability",
    text: "A secure starting point makes every later step possible. The Foundation's program plan includes short-term housing and meal assistance for families as they work toward greater stability.",
    items: ["Short-term housing support", "Meal assistance", "Connections to practical resources"],
  },
  {
    kicker: "Language & learning",
    title: "Education at every age",
    text: "Language access and educational navigation can reduce isolation and open opportunity for children and adults.",
    items: [
      "English proficiency support",
      "School enrollment navigation",
      "Community college pathways",
      "Education-related document support",
    ],
  },
  {
    kicker: "Economic mobility",
    title: "Work, skills & independence",
    text: "The Foundation aims to connect adults with practical training, experienced mentors, certification pathways, and job-readiness support.",
    items: [
      "Vocational skills training",
      "Volunteer professional mentorship",
      "Certification assistance",
      "Pathways toward stable employment",
    ],
  },
  {
    kicker: "Everyday navigation",
    title: "Essential services & referrals",
    text: "Unfamiliar forms and systems can make routine needs feel overwhelming. Trusted guidance can help families understand the next step.",
    items: [
      "Navigation for essential documents",
      "Referrals to qualified legal professionals",
      "Work and identification document guidance",
      "Connections to health-related resources",
    ],
  },
  {
    kicker: "Whole-person support",
    title: "Wellbeing & mental health",
    text: "Families may arrive after disruption, loss, or trauma. The Foundation's program plan recognizes emotional wellbeing as part of rebuilding.",
    items: [
      "Connections to qualified mental health professionals",
      "Respectful, family-centered support",
      "Wellbeing as part of long-term stability",
    ],
  },
  {
    kicker: "Community life",
    title: "Belonging & mutual understanding",
    text: "Starting over is not only a practical transition. Community connection, shared understanding, and cultural respect help make a new place feel like home.",
    items: [
      "Community gatherings",
      "Cross-cultural connection",
      "Public awareness and education",
      "A welcoming local network",
    ],
  },
];

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Support for the whole journey."
        intro="Our program areas reflect the steps families often navigate when rebuilding: first stability, then confidence, independence, and a deeper sense of belonging."
      />

      <section className="content-section content-section-white">
        <div className="section-shell intro-grid">
          <p className="section-label">The model</p>
          <div>
            <h2>Meet urgent needs. Open lasting pathways.</h2>
            <p className="large-copy">
              Housing, language, education, employment, documentation, and
              wellbeing are connected. Progress in one area can unlock movement
              in another, so the Foundation&apos;s plan looks at the whole
              journey instead of a single moment.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell">
          <div className="program-grid">
            {programs.map((program) => (
              <article className="program-card" key={program.title}>
                <span className="program-kicker">{program.kicker}</span>
                <h3>{program.title}</h3>
                <p>{program.text}</p>
                <ul>
                  {program.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section content-section-white">
        <div className="section-shell note-card">
          <div>
            <p className="section-label section-label-light">A clear distinction</p>
            <h2>Program direction, shared honestly.</h2>
          </div>
          <div>
            <p>
              These focus areas come from the Foundation&apos;s organizing
              program plan. As active services, schedules, and community
              partnerships are confirmed, we will publish those details here.
            </p>
            <p>
              If you are seeking support today, contact the Foundation directly
              so we can share the most current information.
            </p>
          </div>
        </div>
      </section>

      <CallToAction
        eyebrow="Start a conversation"
        title="Have a resource, skill, or partnership that fits this work?"
        text="We welcome conversations with educators, service providers, community organizations, and skilled volunteers."
        primaryLabel="Explore partnerships"
        primaryHref="/get-involved"
        secondaryLabel="Email the foundation"
        secondaryHref="mailto:infomoayedfamilyfoundation@gmail.com?subject=Partnership%20Inquiry"
      />
    </>
  );
}
