import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale, locales, pickLocale } from "@/i18n/config";
import { getProjectBySlug, projects } from "@/content/projects";
import { getSiteUrl } from "@/lib/utils";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";

export function generateStaticParams() {
  const combinations: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    for (const project of projects) {
      combinations.push({ locale, slug: project.slug });
    }
  }
  return combinations;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};

  const project = getProjectBySlug(slug);
  if (!project) return {};

  const dict = getDictionary(locale);
  const title = `${pickLocale(project.title, locale)} | ${dict.meta.pages.projects.title}`;
  const description = pickLocale(project.shortDescription, locale);
  const siteUrl = getSiteUrl();
  const canonical = `${siteUrl}/${locale}/projects/${project.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${siteUrl}/en/projects/${project.slug}`,
        id: `${siteUrl}/id/projects/${project.slug}`,
      },
    },
    openGraph: {
      type: "article",
      url: canonical,
      title,
      description,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const projectIndex = projects.findIndex((entry) => entry.slug === slug);
  if (projectIndex === -1) notFound();

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const dict = getDictionary(locale);

  return (
    <ProjectDetailView
      project={project}
      nextProject={nextProject}
      locale={locale}
      dict={dict}
    />
  );
}
