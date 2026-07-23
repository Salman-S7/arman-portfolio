import Link from "next/link";
import {
  artistProfile,
  brandNavigation,
  heroContent,
  primaryNavigation,
} from "@/content";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  const internalNavigation = primaryNavigation.filter(
    (item) => !("external" in item && item.external),
  );

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <Link
            aria-label="Arman Shaikh — Home"
            className={styles.wordmark}
            href={brandNavigation.href}
          >
            {brandNavigation.label}
          </Link>
          <p className={styles.identity}>
            {artistProfile.title}
            <br />
            {heroContent.metadata[0]}
          </p>
        </div>

        <div className={styles.navigation}>
          <nav aria-label="Footer navigation" className={styles.links}>
            {internalNavigation.map((item) => (
              <Link href={item.href} key={item.label}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className={styles.links}>
            <a href={`mailto:${artistProfile.email}`}>Email</a>
            <a
              href={artistProfile.artstation}
              rel="noopener noreferrer"
              target="_blank"
            >
              ArtStation
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {new Date().getFullYear()} {artistProfile.name}
          </span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
