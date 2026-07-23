"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  artistProfile,
  brandNavigation,
  heroContent,
  primaryNavigation,
  projectNavigation,
} from "@/content";
import styles from "./site-header.module.css";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const reducedMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion) {
        return;
      }
      gsap.fromTo(
        "[data-header-entry]",
        { opacity: 0.35, y: -8 },
        {
          opacity: 1,
          duration: 0.52,
          ease: "power3.out",
          stagger: 0.055,
          y: 0,
          clearProps: "opacity,transform",
        },
      );
    },
    {
      dependencies: [reducedMotion],
      revertOnUpdate: true,
      scope: headerRef,
    },
  );

  useGSAP(
    () => {
      if (!isOpen || reducedMotion) {
        return;
      }
      gsap.fromTo(
        "[data-mobile-entry]",
        { opacity: 0.45, y: 8 },
        {
          opacity: 1,
          duration: 0.34,
          ease: "power3.out",
          stagger: 0.045,
          y: 0,
          clearProps: "opacity,transform",
        },
      );
    },
    {
      dependencies: [isOpen, reducedMotion],
      revertOnUpdate: true,
      scope: headerRef,
    },
  );

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const updateHeader = () => {
      setIsScrolled(window.scrollY > 24);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    const focusable = menu
      ? Array.from(menu.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
      : [];

    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      focusable[0]?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab" || focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [closeMenu, isOpen]);

  const solid = pathname !== "/" || isScrolled || isOpen;

  return (
    <header className={styles.header} data-solid={solid} ref={headerRef}>
      <div className={styles.inner}>
        <Link
          aria-label="Arman Shaikh — Home"
          className={styles.wordmark}
          data-header-entry
          href={brandNavigation.href}
        >
          {brandNavigation.label}
        </Link>

        <nav
          aria-label="Primary navigation"
          className={styles.desktopNav}
          data-header-entry
        >
          {primaryNavigation.map((item) =>
            "external" in item && item.external ? (
              <a
                className={styles.navLink}
                href={item.href}
                key={item.label}
                rel="noopener noreferrer"
                target="_blank"
              >
                {item.label}
              </a>
            ) : (
              <Link
                aria-current={
                  isActiveRoute(pathname, item.href) ? "page" : undefined
                }
                className={styles.navLink}
                href={item.href}
                key={item.label}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <Link
          className={styles.projectLink}
          data-header-entry
          href={projectNavigation.href}
        >
          {projectNavigation.label}
        </Link>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className={styles.menuTrigger}
          data-header-entry
          onClick={() => setIsOpen((current) => !current)}
          ref={triggerRef}
          type="button"
        >
          <span>{isOpen ? "Close" : "Menu"}</span>
          {isOpen ? (
            <X aria-hidden="true" size={20} strokeWidth={1.5} />
          ) : (
            <Menu aria-hidden="true" size={20} strokeWidth={1.5} />
          )}
        </button>
      </div>

      <div
        aria-hidden={!isOpen}
        className={styles.mobileMenu}
        data-open={isOpen}
        id="mobile-navigation"
        inert={!isOpen}
        ref={menuRef}
      >
        <nav aria-label="Mobile navigation" className={styles.mobileNav}>
          {primaryNavigation
            .filter((item) => !("external" in item && item.external))
            .map((item, index) => (
              <Link
                aria-current={
                  isActiveRoute(pathname, item.href) ? "page" : undefined
                }
                className={styles.mobileNavLink}
                data-mobile-entry
                href={item.href}
                key={item.label}
                onClick={closeMenu}
              >
                <span aria-hidden="true">0{index + 1}</span>
                {item.label}
              </Link>
            ))}
        </nav>

        <div className={styles.mobileFooter} data-mobile-entry>
          <div className={styles.mobileMeta}>
            <span>{heroContent.metadata[0]}</span>
            <a href={`mailto:${artistProfile.email}`}>{artistProfile.email}</a>
          </div>
          <div className={styles.mobileActions}>
            <a
              href={artistProfile.artstation}
              rel="noopener noreferrer"
              target="_blank"
            >
              ArtStation
            </a>
            <Link href={projectNavigation.href} onClick={closeMenu}>
              {projectNavigation.label}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
