import type { Metadata } from "next";
import Link from "next/link";
import { email } from "../data";
import { FilmModal } from "../components/film-modal";

export const metadata: Metadata = {
  title: "About Arman Shaikh — 3D Artist",
  description: "Learn about Arman Shaikh, a 3D artist based in Pune, creating digital worlds with depth and dimension since 2020.",
};

export default function AboutPage() {
  return (
    <main className="about-page section-cream">
      <header className="page-hero about-hero"><p className="eyebrow">ABOUT / ARMAN SHAIKH</p><h1 className="display">CREATING WHAT<br />THE CAMERA<br />CANNOT CAPTURE.</h1><div><p>Arman Shaikh is a 3D artist based in Pune, Maharashtra, creating digital worlds with depth and dimension since 2020.</p><p>His work exists between still imagery and motion—exploring how form, surface, light and atmosphere can transform an empty digital space into something that feels present.</p></div></header>
      <section className="about-visual visual visual--2"><span className="visual-grid" /><span>AS</span><small>PUNE / INDIA<br />CREATING SINCE 2020</small></section>
      <section className="about-statement"><p className="eyebrow">THE APPROACH</p><div><p className="lead">A blank scene contains no scale, no material, no atmosphere and no story.</p><p>The process is about building each of those elements carefully until the image begins to feel like a place, an object or a moment that could exist beyond the screen.</p></div></section>
      <section className="profile-block"><div><span>NAME</span><strong>Arman Shaikh</strong></div><div><span>ROLE</span><strong>3D Artist</strong></div><div><span>BASED IN</span><strong>Pune, Maharashtra</strong></div><div><span>CREATING SINCE</span><strong>2020</strong></div></section>
      <section className="about-close"><h2 className="display">THE WORK CONTINUES TO EVOLVE—ONE FRAME, ONE EXPERIMENT AND ONE DIGITAL WORLD AT A TIME.</h2><div className="button-row"><Link className="button button-dark" href="/work">Explore the Work ↗</Link><FilmModal /><a className="button button-outline-dark" href={`mailto:${email}`}>Start a Conversation ↗</a></div></section>
    </main>
  );
}
