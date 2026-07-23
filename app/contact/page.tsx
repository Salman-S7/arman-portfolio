import type { Metadata } from "next";
import { ExternalLink, SectionContainer, SectionLabel } from "@/components/ui";
import { ContactForm } from "@/components/forms/contact-form";
import {
  contactContent,
  contactDetails,
  contactPageContent,
} from "@/content";

export const metadata: Metadata = {
  title: { absolute: "Contact Arman Shaikh" },
  description: contactContent.introduction,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="contact-route">
      <header className="route-hero contact-route-hero">
        <SectionContainer>
          <SectionLabel>{contactPageContent.label}</SectionLabel>
          <div className="route-hero-grid">
            <h1>
              {contactContent.heading.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p>{contactContent.introduction}</p>
          </div>
        </SectionContainer>
      </header>

      <section className="contact-route-body">
        <SectionContainer className="contact-route-grid">
          <aside aria-labelledby="contact-information-heading">
            <h2 id="contact-information-heading">
              {contactPageContent.informationLabel}
            </h2>
            <address>
              <strong>{contactDetails.name}</strong>
              <span>{contactDetails.title}</span>
              <span>{contactDetails.location}</span>
            </address>
            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${contactDetails.email}`}>
                    {contactDetails.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={contactDetails.phoneHref}>
                    {contactDetails.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt>ArtStation</dt>
                <dd>
                  <ExternalLink href={contactDetails.artstation}>
                    View profile
                  </ExternalLink>
                </dd>
              </div>
            </dl>
          </aside>
          <div aria-labelledby="project-requirements-heading">
            <h2 id="project-requirements-heading">
              {contactPageContent.formLabel}
            </h2>
            <ContactForm />
          </div>
        </SectionContainer>
      </section>
    </main>
  );
}
