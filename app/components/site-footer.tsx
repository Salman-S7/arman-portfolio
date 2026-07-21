import Link from "next/link";
import { artstationUrl, email } from "../data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-title display">ARMAN SHAIKH<br />3D ARTIST<br />PUNE, INDIA</div>
      <p>Creating digital worlds with depth &amp; dimension since 2020.</p>
      <div className="footer-bottom">
        <nav aria-label="Footer navigation">
          <Link href="/">Index</Link><Link href="/work">Work</Link><Link href="/about">About</Link>
          <Link href="/process">Process</Link><Link href="/contact">Contact</Link>
          <a href={artstationUrl} target="_blank" rel="noreferrer">ArtStation ↗</a>
          <a href={`mailto:${email}`}>Email ↗</a>
        </nav>
        <div className="footer-legal">
          <span>© 2026 Arman Shaikh. All rights reserved.</span>
          <a href="#top">Return to the Beginning ↑</a>
        </div>
      </div>
    </footer>
  );
}
