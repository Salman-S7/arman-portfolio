import type { Metadata } from "next";

export const metadata: Metadata = { title: "Process — Arman Shaikh", description: "The creative process behind selected 3D work by Arman Shaikh." };

const stages = [
  ["01", "Observe", "Collecting references, visual cues and the atmosphere that will guide the work."],
  ["02", "Shape", "Turning an initial idea into form, scale, structure and composition."],
  ["03", "Surface", "Developing the visual character through material, detail and texture."],
  ["04", "Illuminate", "Using light, shadow and contrast to establish depth, focus and mood."],
  ["05", "Refine", "Adjusting every element until the final frame feels clear, balanced and complete."],
];

export default function ProcessPage() {
  return (
    <main className="process-page section-light">
      <header className="page-hero"><p className="eyebrow">PROCESS / FROM IDEA TO FRAME</p><h1 className="display">NOTHING APPEARS<br />FULLY FORMED.</h1><p>Each visual moves through a series of decisions—from the first idea to the final frame.</p></header>
      <div className="process-full">{stages.map(([n,title,copy], index) => <section key={n}><span>{n} / 05</span><div className={`process-shape visual--${index + 1}`} aria-hidden="true" /><h2 className="display">{title.toUpperCase()}</h2><p>{copy}</p></section>)}</div>
      <section className="editorial-statement section-dark"><p className="eyebrow">THE RESULT</p><h2 className="display">THE FINAL IMAGE<br />IS NOT ONE DECISION.<br />IT IS THE RESULT OF<br />HUNDREDS OF<br />SMALLER ONES.</h2></section>
    </main>
  );
}
