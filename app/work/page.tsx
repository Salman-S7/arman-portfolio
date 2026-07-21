import type { Metadata } from "next";
import { Archive } from "../components/archive";

export const metadata: Metadata = {
  title: "Selected Work — Arman Shaikh",
  description: "Explore selected 3D visuals, moving-image studies and digital work by Arman Shaikh.",
};

export default function WorkPage() {
  return (
    <main className="page-main section-light">
      <header className="page-hero">
        <p className="eyebrow">WORK / SELECTED ARCHIVE</p>
        <h1 className="display">A COLLECTION OF<br />DIGITAL WORLDS.</h1>
        <p>Selected 3D visuals, experiments and moving-image studies by Arman Shaikh.</p>
      </header>
      <Archive />
    </main>
  );
}
