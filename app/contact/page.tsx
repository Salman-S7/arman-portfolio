import type { Metadata } from "next";
import { ContactForm } from "../components/contact-form";
import { artstationUrl, email } from "../data";

export const metadata: Metadata = { title: "Contact Arman Shaikh", description: "Contact Arman Shaikh for project enquiries, creative collaborations and portfolio-related communication." };

export default function ContactPage() {
  return (
    <main className="contact-page section-dark">
      <header className="page-hero"><p className="eyebrow">CONTACT / START A CONVERSATION</p><h1 className="display">TELL ME WHAT<br />YOU ARE<br />IMAGINING.</h1><p>Have a project, collaboration or visual idea in mind?<br /><br />Share a little about what you are creating and how Arman can be involved.</p></header>
      <ContactForm />
      <section className="contact-details"><div><span>EMAIL</span><a href={`mailto:${email}`}>{email} ↗</a></div><div><span>PHONE</span><a href="tel:+918788749294">+91 87887 49294 ↗</a></div><div><span>LOCATION</span><strong>Pune, Maharashtra</strong></div><div><span>ARTSTATION</span><a href={artstationUrl} target="_blank" rel="noreferrer">artstation.com/hod_arman ↗</a></div></section>
    </main>
  );
}
