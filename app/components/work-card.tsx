import Link from "next/link";
import type { WorkItem } from "../data";

export function WorkCard({ work, featured = false }: { work: WorkItem; featured?: boolean }) {
  return (
    <article className={`work-card ${featured ? "featured" : ""}`}>
      <Link href={`/work/${work.number}`} className={`work-visual visual visual--${work.visual}`} aria-label={`View ${work.title}`}>
        <span className="visual-grid" />
        <span className="visual-number">{work.number}</span>
        <span className="visual-center">AS</span>
        <span className="visual-open">OPEN</span>
      </Link>
      <div className="work-meta">
        <div><span>{work.title.toUpperCase()}</span><span>{work.label.toUpperCase()}</span></div>
        <p>{work.description}</p>
        <Link href={`/work/${work.number}`}>View Work ↗</Link>
      </div>
    </article>
  );
}
