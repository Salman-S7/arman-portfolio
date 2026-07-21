import Link from "next/link";

export default function NotFound() {
  return <main className="not-found section-dark"><p className="eyebrow">ERROR / 404</p><h1 className="display">THIS FRAME<br />DOES NOT<br />EXIST.</h1><p>The page may have moved, changed or disappeared beyond the edge of the composition.</p><div className="button-row"><Link className="button button-light" href="/">Return to the Index ↗</Link><Link className="button button-ghost" href="/work">Explore the Work ↗</Link></div></main>;
}
