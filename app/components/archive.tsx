"use client";

import { useState } from "react";
import Link from "next/link";
import { works } from "../data";
import { WorkCard } from "./work-card";

export function Archive() {
  const [view, setView] = useState<"grid" | "index">("grid");
  return (
    <>
      <div className="archive-controls">
        <span>22 SELECTED WORKS</span>
        <div role="group" aria-label="Archive view">
          <button className={view === "grid" ? "active" : ""} onClick={() => setView("grid")}>View as Grid</button>
          <button className={view === "index" ? "active" : ""} onClick={() => setView("index")}>View as Index</button>
        </div>
      </div>
      {view === "grid" ? (
        <div className="archive-grid">{works.map((work) => <WorkCard key={work.number} work={work} />)}</div>
      ) : (
        <div className="archive-index">
          {works.map((work) => (
            <Link href={`/work/${work.number}`} key={work.number}>
              <span>{work.number}</span><strong>{work.title.toUpperCase()}</strong><span>{work.label.toUpperCase()}</span><span>VIEW WORK ↗</span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
