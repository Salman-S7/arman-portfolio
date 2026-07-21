"use client";

import { useEffect, useState } from "react";

export function Intro() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setHidden(true), 3900);
    return () => window.clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-id display">ARMAN.<br />3D ARTIST<br />PUNE / INDIA</div>
      <div className="intro-statement display">BUILT FROM NOTHING.<br />MADE TO FEEL REAL.</div>
    </div>
  );
}
