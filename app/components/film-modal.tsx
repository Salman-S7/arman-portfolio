"use client";

import { useEffect, useState } from "react";

export function FilmModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <>
      <button className="button button-ghost" type="button" onClick={() => setOpen(true)}>Watch Showreel ↗</button>
      {open && (
        <div className="film-modal" role="dialog" aria-modal="true" aria-labelledby="film-title">
          <button className="film-close" type="button" onClick={() => setOpen(false)}>Close Film ×</button>
          <div className="film-frame visual visual--6">
            <div>
              <p className="eyebrow">TURN THE SOUND ON. ENTER FULL SCREEN.</p>
              <h2 id="film-title" className="display">ARMAN SHAIKH<br />3D ARTIST SHOWREEL</h2>
              <p className="film-note">The film could not be loaded.<br />A verified showreel source has not been connected yet.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
