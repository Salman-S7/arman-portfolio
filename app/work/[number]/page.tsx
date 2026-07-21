import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { email, works } from "../../data";

type Props = { params: Promise<{ number: string }> };

export function generateStaticParams() {
  return works.map((work) => ({ number: work.number }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { number } = await params;
  const work = works.find((item) => item.number === number);
  return { title: work ? `${work.title} — Arman Shaikh` : "Work — Arman Shaikh", description: work?.description };
}

export default async function ProjectPage({ params }: Props) {
  const { number } = await params;
  const index = works.findIndex((item) => item.number === number);
  if (index === -1) notFound();
  const work = works[index];
  const previous = works[(index - 1 + works.length) % works.length];
  const next = works[(index + 1) % works.length];

  return (
    <main className="project-page section-dark">
      <header className="project-header">
        <div><p className="eyebrow">{work.title.toUpperCase()}</p><p>{work.label.toUpperCase()}</p></div>
        <h1 className="display">{work.heading.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</h1>
        <p>A selected 3D visual study exploring composition, surface, atmosphere and moving imagery.</p>
      </header>
      <div className={`project-stage visual visual--${work.visual}`}><span className="visual-grid" /><span className="visual-number">{work.number}</span><span className="project-mark">ARMAN SHAIKH<br />SELECTED WORK {work.number}</span></div>
      <section className="project-detail"><p className="eyebrow">THE STUDY</p><p>{work.description}</p><p>Empty space is where the work begins.</p></section>
      <nav className="project-nav" aria-label="Project navigation"><Link href={`/work/${previous.number}`}>← Previous Work</Link><Link href="/work">Return to Archive</Link><Link href={`/work/${next.number}`}>Next Work →</Link></nav>
      <section className="project-cta"><h2 className="display">HAVE A PROJECT<br />IN MIND?</h2><a className="button button-light" href={`mailto:${email}`}>Start a Conversation ↗</a></section>
    </main>
  );
}
