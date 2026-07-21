import Link from "next/link";
import { Intro } from "./components/intro";
import { FilmModal } from "./components/film-modal";
import { WorkCard } from "./components/work-card";
import { artstationUrl, email, works } from "./data";

export default function Home() {
  return (
    <main>
      <Intro />
      <section className="hero section-dark">
        <div className="hero-orbit" aria-hidden="true"><span>AS</span></div>
        <p className="eyebrow">ARMAN SHAIKH / 3D ARTIST / PUNE</p>
        <h1 className="display hero-title"><span>BUILT FROM<br />NOTHING.</span><span>MADE TO<br />FEEL REAL.</span></h1>
        <div className="hero-bottom">
          <div><p>Digital worlds, visual studies and moving images<br />shaped through form, light and motion.</p><small>Creating digital worlds with depth &amp; dimension since 2020.</small></div>
          <div className="button-row"><Link className="button button-light" href="#selected-work">Enter the Work ↓</Link><FilmModal /></div>
        </div>
        <span className="scroll-label">Scroll to explore ↓</span>
      </section>

      <section className="section section-light" id="selected-work">
        <p className="eyebrow">01 / SELECTED WORK</p>
        <div className="section-intro"><h2 className="display">NOT EVERY IMAGE<br />BEGINS WITH<br />A CAMERA.</h2><p>A curated collection of digital scenes, visual experiments and moving images created in three dimensions.</p></div>
        <div className="selected-grid"><WorkCard work={works[0]} featured /><WorkCard work={works[1]} /><WorkCard work={works[2]} /></div>
        <div className="section-link"><Link className="text-link" href="/work">View the full archive <span>22 selected works ↗</span></Link></div>
      </section>

      <section className="showreel section-dark">
        <div className="showreel-visual visual visual--5"><span className="visual-grid" /><span className="showreel-ring">PLAY</span><span className="showreel-meta">ARMAN SHAIKH<br />3D ARTIST SHOWREEL</span></div>
        <div className="showreel-copy"><p className="eyebrow">02 / SHOWREEL</p><h2 className="display">THE WORK,<br />IN MOTION.</h2><p>A moving collection of selected 3D work by Arman Shaikh.</p><FilmModal /></div>
      </section>

      <section className="statement-section section-dark"><div className="statement-words display"><span>FORM.</span><span>SURFACE.</span><span>LIGHT.</span><span>MOTION.</span></div><div className="statement-copy"><h2>Every frame begins as an empty space.</h2><p>The work develops where structure, atmosphere and visual storytelling meet.</p></div></section>

      <section className="section section-cream about-preview"><p className="eyebrow">03 / THE ARTIST</p><div className="section-intro"><h2 className="display">IMAGINATION,<br />GIVEN FORM.</h2><div><p>Arman Shaikh is a 3D artist based in Pune, Maharashtra.</p><p>His portfolio brings together selected 3D work, visual studies and moving-image experiments developed since 2020.</p><p>The aim is simple: create digital images that carry depth, atmosphere and a sense of presence.</p><div className="button-row"><Link className="button button-dark" href="/about">Meet Arman ↗</Link><a className="button button-outline-dark" href={artstationUrl} target="_blank" rel="noreferrer">View ArtStation ↗</a></div></div></div></section>

      <section className="section section-light process-preview"><p className="eyebrow">04 / PROCESS</p><div className="section-intro"><h2 className="display">NOTHING APPEARS<br />FULLY FORMED.</h2><p>Each visual moves through a series of decisions—from the first idea to the final frame.</p></div><div className="process-list">{[["01","Observe","Collecting references, visual cues and the atmosphere that will guide the work."],["02","Shape","Turning an initial idea into form, scale, structure and composition."],["03","Surface","Developing the visual character through material, detail and texture."],["04","Illuminate","Using light, shadow and contrast to establish depth, focus and mood."],["05","Refine","Adjusting every element until the final frame feels clear, balanced and complete."]].map(([n,title,copy])=><div key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></div>)}</div><p className="process-close display">THE FINAL IMAGE IS NOT ONE DECISION.<br />IT IS THE RESULT OF HUNDREDS OF SMALLER ONES.</p></section>

      <section className="contact-preview section-dark"><p className="eyebrow">05 / CONTACT</p><h2 className="display">THE NEXT WORLD<br />STARTS WITH A<br />CONVERSATION.</h2><div><p>For project enquiries, collaborations or portfolio-related communication, contact Arman directly.</p><div className="button-row"><a className="button button-light" href={`mailto:${email}`}>Send an Email ↗</a><a className="button button-ghost" href={artstationUrl} target="_blank" rel="noreferrer">View ArtStation ↗</a></div></div></section>
    </main>
  );
}
