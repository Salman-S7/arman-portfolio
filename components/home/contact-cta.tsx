import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionContainer, SectionLabel } from "@/components/ui";
import { artistProfile, contactDetails, homeContent } from "@/content";

export function ContactCta() {
  const { contact } = homeContent;

  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="home-contact home-section"
      data-accent="gold"
    >
      <SectionContainer>
        <SectionLabel index={contact.index}>{contact.label}</SectionLabel>
        <p className="home-contact-eyebrow">{contact.eyebrow}</p>
        <h2 className="home-contact-heading" id="contact-cta-heading">
          {contact.heading.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>

        <div className="home-contact-bottom">
          <div>
            <p className="home-contact-description">{contact.description}</p>
            <address className="home-contact-details">
              <strong>{contactDetails.name}</strong>
              <span>{contactDetails.title}</span>
              <span>{contactDetails.location}</span>
              <a href={`mailto:${contactDetails.email}`}>
                {contactDetails.email}
              </a>
              <a href={contactDetails.phoneHref}>
                {contactDetails.phoneDisplay}
              </a>
            </address>
          </div>

          <div className="home-contact-actions">
            <Link className="home-contact-primary" href="/contact">
              {contact.actions.project}
              <ArrowRight aria-hidden="true" size={18} strokeWidth={1.5} />
            </Link>
            <a href={`mailto:${artistProfile.email}`}>
              {contact.actions.email}
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
            </a>
            <a href={artistProfile.phoneHref}>
              {contact.actions.phone}
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
            </a>
            <a
              href={artistProfile.artstation}
              rel="noopener noreferrer"
              target="_blank"
            >
              {contact.actions.artstation}
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
