export type WorkItem = {
  number: string;
  title: string;
  label: string;
  meta: string;
  description: string;
  heading: string;
  visual: number;
};

const descriptions = [
  "An exploration of form, depth, atmosphere and movement.",
  "A visual study shaped through composition, material and light.",
  "A digital experiment focused on space, mood and motion.",
  "A three-dimensional study developed as a moving visual experience.",
  "A study in structure, surface and cinematic presentation.",
];

const headings = [
  "A STUDY IN\nDEPTH AND\nATMOSPHERE.",
  "FORM,\nLIGHT AND\nMOVEMENT.",
  "BUILDING\nBEYOND THE\nVISIBLE.",
  "A DIGITAL\nSPACE TAKES\nSHAPE.",
  "WHERE FORM\nBECOMES\nFEELING.",
];

const labels = ["3D Visual Study", "Moving Image", "Digital Study"];

export const works: WorkItem[] = Array.from({ length: 22 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    number,
    title: `Selected Work ${number}`,
    label: labels[index % labels.length],
    meta: `WORK ${number} / ${labels[index % labels.length].toUpperCase()}`,
    description: descriptions[index % descriptions.length],
    heading: headings[index % headings.length],
    visual: (index % 6) + 1,
  };
});

export const artstationUrl = "https://www.artstation.com/hod_arman";
export const email = "armanshaikh3d@gmail.com";
