import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MotionCategoryPage } from "@/components/work/motion-category-page";
import { StillProjectPage } from "@/components/work/still-project-page";
import {
  getMotionCategory,
  getStillProject,
  motionCategories,
  projectPageContent,
  stillProjects,
} from "@/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...stillProjects.map((project) => ({ slug: project.slug })),
    ...motionCategories.map((category) => ({ slug: category.slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const stillProject = getStillProject(slug);
  const motionCategory = getMotionCategory(slug);

  if (!stillProject && !motionCategory) {
    return { title: "Work Not Found — Arman Shaikh" };
  }

  const title = stillProject
    ? projectPageContent.metadataTitles[stillProject.slug]
    : `${motionCategory!.title} — Arman Shaikh`;
  const description = stillProject?.description ?? motionCategory!.description;
  const image = stillProject?.cover.src;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title,
      description,
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const stillProject = getStillProject(slug);

  if (stillProject) {
    return <StillProjectPage project={stillProject} />;
  }

  const motionCategory = getMotionCategory(slug);

  if (motionCategory) {
    return <MotionCategoryPage category={motionCategory} />;
  }

  notFound();
}
