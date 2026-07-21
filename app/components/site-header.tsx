"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { artstationUrl, email } from "../data";

const links = [
  ["Index", "/"],
  ["Work", "/work"],
  ["About", "/about"],
  ["Process", "/process"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Arman Shaikh — Index">
        ARMAN<span className="wordmark-dot">.</span>
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([label, href]) => (
          <Link key={label} href={href}>{label}</Link>
        ))}
      </nav>
      <a className="header-cta" href={`mailto:${email}`}>Start a Conversation ↗</a>
      <button
        className="menu-button"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Explore"}
      </button>
      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu-links">
          {links.map(([label, href], index) => (
            <Link key={label} href={href} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>{label.toUpperCase()}
            </Link>
          ))}
        </div>
        <div className="mobile-menu-foot small-copy">
          <div><span>START A CONVERSATION</span><a href={`mailto:${email}`}>{email}</a></div>
          <div><span>PUNE / INDIA</span><a href={artstationUrl} target="_blank" rel="noreferrer">ARTSTATION ↗</a></div>
        </div>
      </div>
    </header>
  );
}
